# Quick Reference Guide & Architecture Deep Dive

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER (Browser)                          │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  Docusaurus Website (React/TypeScript)                            │  │
│  │  ├─ Documentation Pages (Markdown)                                │  │
│  │  ├─ ChatBot Component (Floating Widget)                           │  │
│  │  │  ├─ Message Display                                            │  │
│  │  │  ├─ Input Form                                                 │  │
│  │  │  └─ Streaming Response Handler                                 │  │
│  │  └─ Theme Components (Navbar, Footer, Layout)                     │  │
│  └───────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
                                    ↓ HTTP/REST
┌─────────────────────────────────────────────────────────────────────────┐
│                    API GATEWAY & MIDDLEWARE LAYER                        │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  FastAPI Server (main.py)                                         │  │
│  │  ├─ CORS Middleware                                               │  │
│  │  ├─ Authentication Middleware (JWT)                               │  │
│  │  ├─ Rate Limiting (slowapi)                                       │  │
│  │  └─ Request Validation (Pydantic)                                 │  │
│  └───────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                      BUSINESS LOGIC LAYER                                │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  RAG System (rag_system.py)                                      │   │
│  │  ├─ Query Processing                                             │   │
│  │  ├─ Document Retrieval                                           │   │
│  │  ├─ Context Construction                                         │   │
│  │  └─ LLM Response Generation                                      │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  Query Cache (cache.py)                                          │   │
│  │  ├─ In-Memory Cache (LRU)                                        │   │
│  │  ├─ TTL Management                                               │   │
│  │  └─ Cache Hit/Miss Tracking                                      │   │
│  └──────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                      DATA ACCESS LAYER                                   │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  Vector Store (qdrant_store.py)                                  │   │
│  │  ├─ Semantic Search (HNSW Index)                                 │   │
│  │  ├─ Document Storage                                             │   │
│  │  ├─ Embedding Management                                         │   │
│  │  └─ Similarity Scoring                                           │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  Data Preprocessing (data_preprocessing.py)                      │   │
│  │  ├─ Markdown Extraction                                          │   │
│  │  ├─ Text Chunking                                                │   │
│  │  ├─ Embedding Generation                                         │   │
│  │  └─ Vector Store Initialization                                  │   │
│  └──────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                      EXTERNAL SERVICES                                   │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  Google Gemini API                                               │   │
│  │  ├─ Model: gemini-2.5-flash                                      │   │
│  │  ├─ Streaming Support                                            │   │
│  │  └─ Token Counting                                               │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  Sentence Transformers (Hugging Face)                            │   │
│  │  ├─ Model: all-MiniLM-L6-v2                                      │   │
│  │  ├─ Embedding Dimension: 384                                     │   │
│  │  └─ Local Inference (No API calls)                               │   │
│  └──────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                      STORAGE LAYER                                       │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  Qdrant Vector Database                                          │   │
│  │  ├─ Collection: documents                                        │   │
│  │  ├─ Index Type: HNSW                                             │   │
│  │  ├─ Distance Metric: Cosine                                      │   │
│  │  └─ Persistence: Disk/Memory                                     │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  PostgreSQL Database                                             │   │
│  │  ├─ Users Table                                                  │   │
│  │  ├─ Sessions Table                                               │   │
│  │  ├─ Audit Logs Table                                             │   │
│  │  └─ Configuration Table                                          │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  File System                                                     │   │
│  │  ├─ Markdown Documents (book/manuscript/)                        │   │
│  │  ├─ Configuration Files (configs/)                               │   │
│  │  └─ Static Assets (website/frontend/static/)                     │   │
│  └──────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Request Flow Sequence Diagram

```
User                ChatBot.tsx         FastAPI            RAG System         Vector Store      Gemini API
 │                      │                  │                   │                   │                │
 ├─ Type Query ────────>│                  │                   │                   │                │
 │                      │                  │                   │                   │                │
 │                      ├─ POST /chat-public ──────────────────>│                   │                │
 │                      │                  │                   │                   │                │
 │                      │                  │                   ├─ Check Cache ────>│                │
 │                      │                  │                   │<─ Cache Miss ─────┤                │
 │                      │                  │                   │                   │                │
 │                      │                  │                   ├─ Encode Query ───>│                │
 │                      │                  │                   │<─ Embedding ──────┤                │
 │                      │                  │                   │                   │                │
 │                      │                  │                   ├─ Similarity Search ──────────────>│
 │                      │                  │                   │<─ Top-3 Results ──────────────────┤
 │                      │                  │                   │                   │                │
 │                      │                  │                   ├─ Build Prompt ───>│                │
 │                      │                  │                   │                   │                │
 │                      │                  │                   ├─ Call LLM ────────────────────────>│
 │                      │                  │                   │                   │                │
 │                      │                  │                   │<─ Stream Tokens ──────────────────┤
 │                      │                  │                   │                   │                │
 │                      │<─ Stream Response ─────────────────────────────────────────────────────────┤
 │                      │                  │                   │                   │                │
 │<─ Display Tokens ────┤                  │                   │                   │                │
 │                      │                  │                   │                   │                │
```

---

## Data Model

### Vector Store Schema
```
Collection: documents
├─ id: UUID (unique identifier)
├─ vector: float[384] (embedding from all-MiniLM-L6-v2)
├─ payload:
│  ├─ content: string (document text)
│  ├─ chapter: string (source chapter)
│  ├─ section: string (source section)
│  ├─ created_at: timestamp
│  └─ updated_at: timestamp
└─ metadata:
   ├─ relevance_score: float (0-1)
   └─ access_count: integer
```

### PostgreSQL Schema
```
users
├─ id: UUID (PK)
├─ email: VARCHAR(255) (UNIQUE)
├─ name: VARCHAR(255)
├─ role: VARCHAR(50) (default: 'user')
├─ profile_picture: VARCHAR(500)
├─ created_at: TIMESTAMP
└─ updated_at: TIMESTAMP

sessions
├─ id: UUID (PK)
├─ user_id: UUID (FK → users.id)
├─ token: VARCHAR(500) (UNIQUE)
├─ expires_at: TIMESTAMP
└─ created_at: TIMESTAMP

audit_logs
├─ id: UUID (PK)
├─ user_id: UUID (FK → users.id)
├─ action: VARCHAR(100)
├─ resource: VARCHAR(100)
├─ details: JSONB
├─ ip_address: VARCHAR(45)
├─ user_agent: TEXT
└─ created_at: TIMESTAMP
```

---

## API Endpoints Reference

### Public Endpoints (No Auth Required)

#### POST /chat-public
**Rate Limit**: 5 requests/minute per IP

**Request**:
```json
{
  "query": "What is ROS 2?",
  "language": "en"
}
```

**Response** (200 OK):
```json
{
  "response": "ROS 2 is a robotics middleware framework..."
}
```

**Error Response** (400 Bad Request):
```json
{
  "message": "Query parameter is required."
}
```

**Error Response** (429 Too Many Requests):
```json
{
  "detail": "Rate limit exceeded"
}
```

---

#### GET /health
**Purpose**: Health check endpoint

**Response** (200 OK):
```json
{
  "status": "OK",
  "service": "backend"
}
```

---

### Authenticated Endpoints (JWT Required)

#### POST /chat
**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "query": "What is ROS 2?",
  "language": "en"
}
```

**Response** (200 OK):
```json
{
  "response": "ROS 2 is a robotics middleware framework...",
  "user": "user@example.com"
}
```

---

#### POST /chat-stream
**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "query": "What is ROS 2?",
  "language": "en"
}
```

**Response** (200 OK - Streaming NDJSON):
```
{"token": "ROS"}
{"token": " 2"}
{"token": " is"}
{"token": " a"}
...
{"done": true, "full_response": "ROS 2 is a robotics middleware framework..."}
```

---

#### POST /auth/token
**Purpose**: Login and get JWT token

**Request**:
```json
{
  "username": "user@example.com",
  "password": "password123"
}
```

**Response** (200 OK):
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

---

#### GET /auth/me
**Headers**: `Authorization: Bearer <token>`

**Response** (200 OK):
```json
{
  "username": "user@example.com"
}
```

---

## Configuration Files

### data_config.json
```json
{
  "data_sources": [
    {
      "path": "book/manuscript",
      "type": "markdown"
    }
  ],
  "text_splitting": {
    "chunk_size": 1000,
    "chunk_overlap": 200,
    "separator": "\n\n"
  },
  "embedding_model": "sentence-transformers/all-MiniLM-L6-v2",
  "vectorstore": {
    "type": "qdrant",
    "path": "vectorstore.pkl",
    "collection_name": "documents",
    "embedding_dimension": 384,
    "distance_metric": "cosine"
  },
  "llm": {
    "provider": "google",
    "model": "gemini-2.5-flash",
    "temperature": 0.7,
    "max_tokens": 2048
  }
}
```

---

## Performance Benchmarks

### Current Performance (Before Optimization)
```
Query Type              Latency    Notes
─────────────────────────────────────────────────────────
Simple Query           50-100s    O(n) vector search
Repeated Query         50-100s    No caching
Streaming Response     1-5s       LLM latency only
Vector Store Init      30-60s     All documents processed
```

### Target Performance (After Optimization)
```
Query Type              Latency    Improvement
─────────────────────────────────────────────────────────
Simple Query           100-500ms  50-100x faster
Cached Query           <10ms      5000x faster
Streaming Response     1-5s       Same (LLM bound)
Vector Store Init      <5s        10x faster
```

---

## Troubleshooting Guide

### Issue: "LLM not available" Error

**Symptoms**: Chat returns "LLM not available" message

**Causes**:
1. GEMINI_API_KEY not set
2. API key invalid or expired
3. Gemini API service down
4. Network connectivity issue

**Solutions**:
```bash
# Check environment variable
echo $GEMINI_API_KEY

# Verify API key is valid
curl -X GET "https://generativelanguage.googleapis.com/v1beta/models?key=$GEMINI_API_KEY"

# Check network connectivity
ping generativelanguage.googleapis.com

# Restart backend service
python -m uvicorn main:app --reload
```

---

### Issue: Vector Store Not Found

**Symptoms**: "Vector store not found. Initializing from source documents..."

**Causes**:
1. First run (expected)
2. vectorstore.pkl deleted
3. Wrong path in data_config.json

**Solutions**:
```bash
# Check if vectorstore exists
ls -la vectorstore.pkl

# Verify config path
cat configs/data_config.json | grep vectorstore

# Reinitialize vector store
python website/backend/data_preprocessing.py

# Check file permissions
chmod 644 vectorstore.pkl
```

---

### Issue: CORS Error in Browser

**Symptoms**: "Access to XMLHttpRequest blocked by CORS policy"

**Causes**:
1. Frontend URL not in ALLOWED_ORIGINS
2. CORS middleware not configured
3. Credentials not sent with request

**Solutions**:
```bash
# Check CORS configuration
grep -A 5 "ALLOWED_ORIGINS" website/backend/main.py

# Update .env
ALLOWED_ORIGINS=http://localhost:3000,https://ammijee.vercel.app

# Restart backend
python -m uvicorn main:app --reload
```

---

### Issue: Rate Limiting Blocking Requests

**Symptoms**: "429 Too Many Requests" error

**Causes**:
1. Exceeded 5 requests/minute limit
2. Multiple requests from same IP
3. Rate limiter misconfigured

**Solutions**:
```bash
# Check rate limit configuration
grep -A 3 "limiter.limit" website/backend/main.py

# Increase limit (if needed)
@limiter.limit("10/minute")  # Changed from 5 to 10

# Wait before retrying
sleep 60  # Wait 1 minute
```

---

### Issue: High Memory Usage

**Symptoms**: Backend process using >1GB RAM

**Causes**:
1. Large vector store in memory
2. Query cache growing unbounded
3. Memory leak in streaming responses

**Solutions**:
```bash
# Monitor memory usage
ps aux | grep python

# Check vector store size
du -h vectorstore.pkl

# Reduce cache size
# In cache.py, change max_size
query_cache = QueryCache(max_size=500)  # Reduced from 1000

# Restart backend
python -m uvicorn main:app --reload
```

---

## Development Workflow

### Local Setup
```bash
# Clone repository
git clone https://github.com/farida-bano/ammijee.git
cd ammijee

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r website/backend/requirements.txt

# Set environment variables
cp website/backend/.env.example website/backend/.env
# Edit .env with your API keys

# Initialize vector store
python website/backend/data_preprocessing.py

# Start backend
python -m uvicorn website.backend.main:app --reload --port 8001

# In another terminal, start frontend
cd website/frontend
npm install
npm start
```

### Testing
```bash
# Run backend tests
pytest website/backend/ -v

# Run frontend tests
cd website/frontend
npm test

# Run integration tests
pytest website/backend/test_integration.py -v
```

### Deployment
```bash
# Build frontend
cd website/frontend
npm run build

# Deploy to Vercel
vercel deploy --prod

# Deploy backend to Render
# (Configure via Render dashboard)
```

---

## Key Metrics Dashboard

### Recommended Monitoring Setup

**Prometheus Metrics** (add to main.py):
```python
from prometheus_client import Counter, Histogram, Gauge

# Counters
chat_requests = Counter('chat_requests_total', 'Total chat requests')
chat_errors = Counter('chat_errors_total', 'Total chat errors')
cache_hits = Counter('cache_hits_total', 'Total cache hits')

# Histograms
response_time = Histogram('response_time_seconds', 'Response time in seconds')
vector_search_time = Histogram('vector_search_seconds', 'Vector search time')

# Gauges
active_connections = Gauge('active_connections', 'Active connections')
vector_store_size = Gauge('vector_store_size_bytes', 'Vector store size')
```

### Grafana Dashboard Queries
```
# Average response time
rate(response_time_seconds_sum[5m]) / rate(response_time_seconds_count[5m])

# Error rate
rate(chat_errors_total[5m]) / rate(chat_requests_total[5m])

# Cache hit rate
rate(cache_hits_total[5m]) / rate(chat_requests_total[5m])

# Vector search latency
rate(vector_search_seconds_sum[5m]) / rate(vector_search_seconds_count[5m])
```

---

## Common Commands Reference

```bash
# Backend
python -m uvicorn website.backend.main:app --reload
python website/backend/data_preprocessing.py
pytest website/backend/ -v

# Frontend
npm start
npm run build
npm test

# Database
psql -U postgres -d ammi_auth
\dt  # List tables
\q   # Quit

# Docker
docker-compose up -d
docker-compose logs -f backend
docker-compose down

# Git
git status
git add .
git commit -m "message"
git push origin main
```

---

## Resources & Documentation

- **Docusaurus**: https://docusaurus.io/docs
- **FastAPI**: https://fastapi.tiangolo.com/
- **Qdrant**: https://qdrant.tech/documentation/
- **Sentence Transformers**: https://www.sbert.net/
- **Google Gemini API**: https://ai.google.dev/
- **React**: https://react.dev/
- **PostgreSQL**: https://www.postgresql.org/docs/

---

## Support & Contact

- **GitHub Issues**: https://github.com/farida-bano/ammijee/issues
- **Documentation**: https://ammijee.vercel.app/
- **Email**: farida@example.com
