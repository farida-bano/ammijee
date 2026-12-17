#!/bin/bash

# Hugging Face Spaces Deployment Script
# This script helps you deploy Farida Bot to Hugging Face Spaces

set -e

echo "🚀 Farida Bot - Hugging Face Spaces Deployment"
echo "=============================================="
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

# Get user inputs
read -p "Enter your Hugging Face username: " HF_USERNAME
read -p "Enter your Space name (e.g., farida-bot): " SPACE_NAME
read -p "Enter your Hugging Face token (from https://huggingface.co/settings/tokens): " HF_TOKEN

# Validate inputs
if [ -z "$HF_USERNAME" ] || [ -z "$SPACE_NAME" ] || [ -z "$HF_TOKEN" ]; then
    echo "❌ All fields are required!"
    exit 1
fi

SPACE_URL="https://huggingface.co/spaces/$HF_USERNAME/$SPACE_NAME"
CLONE_URL="https://$HF_USERNAME:$HF_TOKEN@huggingface.co/spaces/$HF_USERNAME/$SPACE_NAME"

echo ""
echo "📋 Deployment Configuration:"
echo "   Username: $HF_USERNAME"
echo "   Space Name: $SPACE_NAME"
echo "   Space URL: $SPACE_URL"
echo ""

# Create temporary directory for deployment
TEMP_DIR="/tmp/farida-hf-deploy-$$"
mkdir -p "$TEMP_DIR"
cd "$TEMP_DIR"

echo "📥 Cloning Hugging Face Space..."
git clone "$CLONE_URL" . 2>/dev/null || {
    echo "❌ Failed to clone. Check your username, space name, and token."
    rm -rf "$TEMP_DIR"
    exit 1
}

echo "✅ Space cloned successfully"
echo ""

# Copy files
echo "📦 Copying application files..."
cp /Users/sarosh/Desktop/hi/app.py .
cp /Users/sarosh/Desktop/hi/requirements-hf.txt ./requirements.txt
cp /Users/sarosh/Desktop/hi/Dockerfile .
cp -r /Users/sarosh/Desktop/hi/website ./website

echo "✅ Files copied"
echo ""

# Create .gitignore
echo "🔐 Setting up .gitignore..."
cat >> .gitignore << 'EOF'
.env
.env.local
__pycache__/
*.pyc
*.pyo
.pytest_cache/
.venv/
venv/
env/
*.log
.DS_Store
EOF

echo "✅ .gitignore configured"
echo ""

# Create README for the space
cat > README.md << 'EOF'
# Farida Bot

A RAG-powered chatbot deployed on Hugging Face Spaces.

## Features
- 🤖 AI-powered responses using RAG
- 🔐 Authentication support
- 🌍 Multi-language support
- ⚡ Streaming responses

## API Endpoints
- `GET /health` - Health check
- `POST /chat-public` - Public chat endpoint
- `POST /chat` - Authenticated chat
- `POST /chat-stream` - Streaming responses

## Environment Variables
Set these in your Space secrets:
- `SECRET_KEY` - JWT secret key
- `GOOGLE_API_KEY` - Google Generative AI key
- `COHERE_API_KEY` - Cohere API key
- `QDRANT_URL` - Qdrant vector database URL
- `QDRANT_API_KEY` - Qdrant API key

## Deployment
This Space is automatically deployed from the repository.
EOF

echo "📝 README created"
echo ""

# Commit and push
echo "🚀 Pushing to Hugging Face..."
git add .
git commit -m "Deploy Farida Bot to Hugging Face Spaces" || echo "No changes to commit"
git push -u origin main 2>/dev/null || git push -u origin master 2>/dev/null || {
    echo "❌ Failed to push. Check your token and permissions."
    rm -rf "$TEMP_DIR"
    exit 1
}

echo "✅ Pushed successfully!"
echo ""

# Cleanup
cd /
rm -rf "$TEMP_DIR"

echo "🎉 Deployment Complete!"
echo ""
echo "📊 Your Space is being built and deployed."
echo "   Check progress at: $SPACE_URL"
echo ""
echo "⏱️  Deployment usually takes 2-5 minutes."
echo ""
echo "📝 Next steps:"
echo "   1. Go to $SPACE_URL"
echo "   2. Add environment variables in Space settings"
echo "   3. Wait for deployment to complete"
echo "   4. Test your API endpoints"
echo ""
