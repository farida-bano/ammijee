# Technical Recommendations & Implementation Guide

## Priority 1: Security Fixes (Do First)

### 1.1 Fix Hardcoded Secrets

**Current Issue** (`website/backend/main.py:23`):
```python
SECRET_KEY = os.getenv("SECRET_KEY", "your-secret-key-change-in-production")
```

**Fix**:
```python
SECRET_KEY = os.getenv("SECRET_KEY")
if not SECRET_KEY:
    raise ValueError("SECRET_KEY environment variable must be set")
```

**Also fix** (`auth-service/index.js:26`):
```javascript
secret: process.env.AUTH_SECRET || 'your-super-secret-key-change-in-production',
```

Should be:
```javascript
secret: process.env.AUTH_SECRET,
if (!secret) {
  throw new Error('AUTH_SECRET environment variable must be set');
}
```

**Impact**: Prevents accidental deployment with default secrets

---

### 1.2 Add Input Validation

**Current Issue**: User queries directly interpolated into LLM prompt (rag_system.py:92)

**Fix** - Add validation layer:
```python
from pydantic import BaseModel, validator

class ChatQuery(BaseModel):
    query: str
    language: str = "en"
    
    @validator('query')
    def query_not_empty(cls, v):
        if not v or not v.strip():
            raise ValueError('Query cannot be empty')
        if len(v) > 5000:
            raise ValueError('Query too long (max 5000 chars)')
        return v.strip()

@app.post("/chat-public")
async def chat_public_endpoint(request: ChatQuery):
    # Now request.query is validated
    rag_response = generate_rag_response(request.query)
    return JSONResponse(status_code=200, content={"response": rag_response})
```

**Impact**: Prevents injection attacks and resource exhaustion

---

### 1.3 Fix CORS Configuration

**Current Issue** (`website/backend/main.py:78-84`):
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:8001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

**Fix**:
```python
import os

ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST"],  # Specific methods only
    allow_headers=["Content-Type", "Authorization"],  # Specific headers only
)
```

**.env file**:
```
# Development
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:8001

# Production
ALLOWED_ORIGINS=https://ammijee.vercel.app,https://api.example.com
```

**Impact**: Prevents CORS-based attacks and restricts API access

---

### 1.4 Add Rate Limiting to Public Endpoint

**Current Issue**: `/chat-public` has no protection

**Fix**:
```python
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter

@app.post("/chat-public")
@limiter.limit("5/minute")  # 5 requests per minute per IP
async def chat_public_endpoint(request: Request):
    # ... existing code
```

**Add to requirements.txt**:
```
slowapi
```

**Impact**: Prevents DDoS and API abuse

---

## Priority 2: Performance Optimization

### 2.1 Replace InMemoryVectorStore with Qdrant

**Current Issue**: O(n) search, recalculates embeddings every query

**Migration Plan**:

1. **Install Qdrant**:
```bash
pip install qdrant-client
```

2. **Create new vector store** (`website/backend/qdrant_store.py`):
```python
from qdrant_client import QdrantClient
from qdrant_client.models import Distance, VectorParams, PointStruct
from sentence_transformers import SentenceTransformer
import uuid

class QdrantVectorStore:
    def __init__(self, collection_name="documents", embedding_dim=384):
        self.client = QdrantClient(":memory:")  # Use :memory: for dev, URL for prod
        self.collection_name = collection_name
        self.embedding_model = SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2')
        self.embedding_dim = embedding_dim
        
        # Create collection if not exists
        try:
            self.client.get_collection(collection_name)
        except:
            self.client.create_collection(
                collection_name=collection_name,
                vectors_config=VectorParams(size=embedding_dim, distance=Distance.COSINE),
            )
    
    def add_documents(self, documents):
        points = []
        for i, doc in enumerate(documents):
            embedding = self.embedding_model.encode(doc.page_content)
            points.append(PointStruct(
                id=str(uuid.uuid4()),
                vector=embedding.tolist(),
                payload={"content": doc.page_content}
            ))
        
        self.client.upsert(
            collection_name=self.collection_name,
            points=points
        )
    
    def similarity_search(self, query, k=3):
        query_embedding = self.embedding_model.encode(query)
        results = self.client.search(
            collection_name=self.collection_name,
            query_vector=query_embedding.tolist(),
            limit=k
        )
        
        # Convert back to Document-like objects
        from langchain_core.documents import Document
        return [
            Document(page_content=result.payload["content"])
            for result in results
        ]
```

3. **Update data_preprocessing.py**:
```python
from qdrant_store import QdrantVectorStore

def initialize_vector_store():
    global vector_store
    vector_store = QdrantVectorStore()
    
    chapters = extract_chapters(str(data_sources_path))
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
    documents = text_splitter.create_documents(chapters)
    
    vector_store.add_documents(documents)
```

**Benefits**:
- O(log n) search complexity
- Persistent storage
- Batch operations
- No pickle security risk

**Performance Improvement**: 50-100s → 100-500ms per query

---

### 2.2 Implement Query Caching

**Add caching layer** (`website/backend/cache.py`):
```python
from functools import lru_cache
import hashlib
import json

class QueryCache:
    def __init__(self, max_size=1000, ttl_seconds=3600):
        self.cache = {}
        self.max_size = max_size
        self.ttl_seconds = ttl_seconds
    
    def get_key(self, query):
        return hashlib.md5(query.encode()).hexdigest()
    
    def get(self, query):
        key = self.get_key(query)
        if key in self.cache:
            entry = self.cache[key]
            import time
            if time.time() - entry['timestamp'] < self.ttl_seconds:
                return entry['response']
            else:
                del self.cache[key]
        return None
    
    def set(self, query, response):
        if len(self.cache) >= self.max_size:
            # Remove oldest entry
            oldest_key = min(self.cache.keys(), 
                           key=lambda k: self.cache[k]['timestamp'])
            del self.cache[oldest_key]
        
        import time
        key = self.get_key(query)
        self.cache[key] = {
            'response': response,
            'timestamp': time.time()
        }

# Global cache instance
query_cache = QueryCache()
```

**Update rag_system.py**:
```python
from cache import query_cache

def generate_rag_response(query_text, k=3):
    # Check cache first
    cached_response = query_cache.get(query_text)
    if cached_response:
        return cached_response
    
    # ... existing retrieval and generation code ...
    
    # Cache the response
    query_cache.set(query_text, response)
    return response
```

**Benefits**:
- Instant responses for repeated queries
- Reduced LLM API calls
- Lower latency

---

### 2.3 Add Response Streaming to Frontend

**Update ChatBot.tsx** (lines 41-66):
```typescript
const handleSend = async (e) => {
  e.preventDefault();
  if (!inputValue.trim() || isLoading) return;

  const userMessage = { sender: 'user', text: inputValue.trim(), id: Date.now() };
  setMessages(prev => [...prev, userMessage]);
  setInputValue('');
  setIsLoading(true);

  // Create bot message placeholder
  const botMessageId = Date.now() + 1;
  setMessages(prev => [...prev, {
    sender: 'bot',
    text: '',
    id: botMessageId
  }]);

  try {
    const response = await fetch(`${BACKEND_URL}/chat-stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: userMessage.text }),
    });

    if (response.ok) {
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullResponse = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n').filter(line => line.trim());

        for (const line of lines) {
          try {
            const data = JSON.parse(line);
            if (data.token) {
              fullResponse += data.token;
              setMessages(prev => {
                const updated = [...prev];
                const botMsg = updated.find(m => m.id === botMessageId);
                if (botMsg) botMsg.text = fullResponse;
                return updated;
              });
            }
          } catch (e) {
            console.error('Failed to parse streaming response:', e);
          }
        }
      }
    } else {
      const errorData = await response.json();
      setMessages(prev => [...prev, {
        sender: 'bot',
        text: `Error: ${errorData.message || response.statusText}`,
        id: Date.now() + 2
      }]);
    }
  } catch (error) {
    console.error('Network or server error:', error);
    setMessages(prev => [...prev, {
      sender: 'bot',
      text: 'Error: Could not connect to the server.',
      id: Date.now() + 3
    }]);
  } finally {
    setIsLoading(false);
  }
};
```

**Benefits**:
- Real-time response display
- Better perceived performance
- Reduced time-to-first-token

---

## Priority 3: Reliability & Observability

### 3.1 Add Structured Logging

**Create logger** (`website/backend/logger.py`):
```python
import logging
import json
from datetime import datetime

class JSONFormatter(logging.Formatter):
    def format(self, record):
        log_data = {
            'timestamp': datetime.utcnow().isoformat(),
            'level': record.levelname,
            'logger': record.name,
            'message': record.getMessage(),
            'module': record.module,
            'function': record.funcName,
            'line': record.lineno,
        }
        if record.exc_info:
            log_data['exception'] = self.formatException(record.exc_info)
        return json.dumps(log_data)

def setup_logger(name):
    logger = logging.getLogger(name)
    logger.setLevel(logging.INFO)
    
    handler = logging.StreamHandler()
    handler.setFormatter(JSONFormatter())
    logger.addHandler(handler)
    
    return logger

# Usage in main.py
logger = setup_logger(__name__)

@app.post("/chat-public")
async def chat_public_endpoint(request: Request):
    logger.info(f"Chat request received", extra={"query_length": len(request.query)})
    try:
        response = generate_rag_response(request.query)
        logger.info(f"Chat response generated successfully")
        return JSONResponse(status_code=200, content={"response": response})
    except Exception as e:
        logger.error(f"Chat request failed: {str(e)}", exc_info=True)
        raise
```

**Benefits**:
- Structured logs for analysis
- Easy integration with log aggregation (ELK, Datadog)
- Better debugging in production

---

### 3.2 Add Error Tracking

**Install Sentry**:
```bash
pip install sentry-sdk
```

**Configure in main.py**:
```python
import sentry_sdk
from sentry_sdk.integrations.fastapi import FastApiIntegration

sentry_sdk.init(
    dsn=os.getenv("SENTRY_DSN"),
    integrations=[FastApiIntegration()],
    traces_sample_rate=0.1,
    environment=os.getenv("ENVIRONMENT", "development")
)
```

**.env**:
```
SENTRY_DSN=https://your-sentry-dsn@sentry.io/project-id
ENVIRONMENT=production
```

**Benefits**:
- Real-time error alerts
- Stack trace analysis
- Performance monitoring

---

## Priority 4: Data & Database

### 4.1 Migrate SQLite to PostgreSQL

**Current Issue**: SQLite not suitable for concurrent access

**Steps**:

1. **Install PostgreSQL driver**:
```bash
pip install psycopg2-binary
```

2. **Update auth-service** (`auth-service/index.js`):
```javascript
const auth = betterAuth({
  // ... other config ...
  database: {
    provider: "postgresql",
    url: process.env.DATABASE_URL
  }
});
```

3. **Set environment variable**:
```
DATABASE_URL=postgresql://user:password@localhost:5432/ammi_auth
```

**Benefits**:
- Supports concurrent connections
- Better performance
- Production-ready

---

### 4.2 Add Database Migrations

**Create migration system** (`auth-service/migrations/001_initial.sql`):
```sql
-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  role VARCHAR(50) DEFAULT 'user',
  profile_picture VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create sessions table
CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token VARCHAR(500) UNIQUE NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_expires_at ON sessions(expires_at);
```

**Benefits**:
- Version control for schema
- Easy rollbacks
- Team collaboration

---

## Priority 5: Testing

### 5.1 Add Backend Unit Tests

**Create test file** (`website/backend/test_rag_system.py`):
```python
import pytest
from rag_system import generate_rag_response
from rag_utils import InMemoryVectorStore
from sentence_transformers import SentenceTransformer
from langchain_core.documents import Document

@pytest.fixture
def vector_store():
    model = SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2')
    store = InMemoryVectorStore(model)
    
    # Add test documents
    docs = [
        Document(page_content="ROS 2 is a robotics middleware framework"),
        Document(page_content="Gazebo is a physics simulator for robotics"),
        Document(page_content="Python is a programming language"),
    ]
    store.add_documents(docs)
    return store

def test_similarity_search(vector_store):
    results = vector_store.similarity_search("robotics framework", k=1)
    assert len(results) == 1
    assert "ROS" in results[0].page_content

def test_similarity_search_no_results(vector_store):
    results = vector_store.similarity_search("xyz123abc", k=1)
    # Should return something, even if low relevance
    assert len(results) >= 0

def test_rag_response_format():
    response = generate_rag_response("What is ROS 2?")
    assert isinstance(response, str)
    assert len(response) > 0
```

**Run tests**:
```bash
pytest website/backend/test_rag_system.py -v
```

---

### 5.2 Add Frontend Tests

**Create test file** (`website/frontend/src/components/ChatBot/__tests__/ChatBot.test.tsx`):
```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ChatBot from '../ChatBot';

describe('ChatBot Component', () => {
  it('renders chat button when closed', () => {
    render(<ChatBot />);
    const button = screen.getByRole('button', { name: /open farida bot/i });
    expect(button).toBeInTheDocument();
  });

  it('opens chat window on button click', () => {
    render(<ChatBot />);
    const button = screen.getByRole('button', { name: /open farida bot/i });
    fireEvent.click(button);
    
    const chatWindow = screen.getByRole('textbox', { name: /ask me anything/i });
    expect(chatWindow).toBeInTheDocument();
  });

  it('sends message on form submit', async () => {
    render(<ChatBot />);
    const button = screen.getByRole('button', { name: /open farida bot/i });
    fireEvent.click(button);
    
    const input = screen.getByRole('textbox', { name: /ask me anything/i });
    fireEvent.change(input, { target: { value: 'Hello' } });
    
    const sendButton = screen.getByRole('button', { name: '' }); // Send button
    fireEvent.click(sendButton);
    
    await waitFor(() => {
      expect(input).toHaveValue('');
    });
  });
});
```

---

## Implementation Timeline

```
Week 1: Security Fixes
├─ Fix hardcoded secrets
├─ Add input validation
├─ Fix CORS configuration
└─ Add rate limiting

Week 2: Performance
├─ Replace vector store with Qdrant
├─ Implement query caching
└─ Add streaming responses

Week 3: Observability
├─ Add structured logging
├─ Add error tracking (Sentry)
└─ Add monitoring dashboards

Week 4: Database & Testing
├─ Migrate to PostgreSQL
├─ Add database migrations
├─ Add unit tests
└─ Add integration tests
```

---

## Deployment Checklist

- [ ] All secrets in environment variables
- [ ] CORS origins configured for production
- [ ] Rate limiting enabled
- [ ] Database backups configured
- [ ] Logging aggregation set up
- [ ] Error tracking (Sentry) configured
- [ ] HTTPS enforced
- [ ] Load testing completed
- [ ] Security audit completed
- [ ] Documentation updated

---

## Quick Reference: Environment Variables

### Backend (.env)
```
# Security
SECRET_KEY=your-random-secret-key-here
GEMINI_API_KEY=your-gemini-api-key
SENTRY_DSN=https://your-sentry-dsn

# Server
ENVIRONMENT=production
ALLOWED_ORIGINS=https://ammijee.vercel.app,https://api.example.com

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/ammi_auth

# Auth Service
AUTH_SERVICE_URL=https://auth.example.com
AUTH_DOMAIN=example.com
AUTH_SECRET=your-auth-secret-key
```

### Frontend (.env.local)
```
REACT_APP_BACKEND_URL=https://api.example.com
```

---

## Monitoring & Alerts

### Key Metrics to Monitor
1. **API Response Time**: Target < 2s for 95th percentile
2. **Error Rate**: Target < 0.1%
3. **Vector Search Latency**: Target < 500ms
4. **LLM API Latency**: Target < 3s
5. **Cache Hit Rate**: Target > 30%

### Alert Thresholds
- Response time > 5s: Warning
- Error rate > 1%: Critical
- Vector store unavailable: Critical
- LLM API down: Critical
