# Hugging Face Spaces Deployment Guide

## 🚀 Deploy Farida Bot to Hugging Face Spaces

### Prerequisites
- Hugging Face account (free at https://huggingface.co)
- Git installed
- Your API keys ready (Google Generative AI, Cohere, etc.)

---

## Step 1: Create a Hugging Face Space

1. Go to https://huggingface.co/spaces
2. Click **"Create new Space"**
3. Fill in the details:
   - **Space name**: `farida-bot` (or your preferred name)
   - **License**: Select appropriate license
   - **Space SDK**: Select **Docker**
   - **Visibility**: Public or Private
4. Click **"Create Space"**

---

## Step 2: Clone Your Space Repository

```bash
git clone https://huggingface.co/spaces/YOUR_USERNAME/farida-bot
cd farida-bot
```

---

## Step 3: Copy Files to Your Space

Copy these files from your project to the cloned space directory:

```bash
# Copy the main app file
cp /path/to/your/app.py .

# Copy requirements
cp /path/to/your/requirements-hf.txt ./requirements.txt

# Copy Dockerfile
cp /path/to/your/Dockerfile .

# Copy your website backend
cp -r /path/to/your/website ./website
```

---

## Step 4: Create .env File

Create a `.env` file in your space with your API keys:

```env
SECRET_KEY=your-secret-key-here
GOOGLE_API_KEY=your-google-generative-ai-key
COHERE_API_KEY=your-cohere-api-key
QDRANT_URL=your-qdrant-url
QDRANT_API_KEY=your-qdrant-api-key
```

**Important**: Add `.env` to `.gitignore` to avoid committing secrets:

```bash
echo ".env" >> .gitignore
```

---

## Step 5: Push to Hugging Face

```bash
git add .
git commit -m "Deploy Farida Bot to Hugging Face Spaces"
git push
```

Hugging Face will automatically:
- Build the Docker image
- Deploy your application
- Provide a public URL

---

## Step 6: Access Your Deployed App

Once deployment is complete, your app will be available at:
```
https://huggingface.co/spaces/YOUR_USERNAME/farida-bot
```

---

## 📋 Environment Variables Setup

### On Hugging Face Spaces:

1. Go to your Space settings
2. Click **"Repository secrets"**
3. Add each environment variable:
   - `SECRET_KEY`
   - `GOOGLE_API_KEY`
   - `COHERE_API_KEY`
   - `QDRANT_URL`
   - `QDRANT_API_KEY`

---

## 🔧 Troubleshooting

### App won't start?
- Check logs: Click **"Logs"** in your Space
- Verify all dependencies in `requirements.txt`
- Ensure port is set to `7860`

### API keys not working?
- Verify keys are added to Repository secrets
- Check `.env` file is in `.gitignore`
- Restart the Space

### Memory issues?
- Hugging Face free tier has limited resources
- Consider upgrading to paid tier for larger models
- Optimize your vector store size

---

## 📊 API Endpoints

Once deployed, your API will be available at:

- **Health Check**: `GET /health`
- **Public Chat**: `POST /chat-public`
- **Authenticated Chat**: `POST /chat`
- **Streaming Chat**: `POST /chat-stream`
- **Login**: `POST /auth/token`

---

## 🎯 Next Steps

1. Test your API endpoints
2. Set up frontend to call your deployed backend
3. Monitor logs for errors
4. Scale up if needed

---

## 💡 Tips

- Use Hugging Face Spaces for free hosting
- For production, consider Render, Railway, or Vercel
- Keep your API keys secure
- Monitor resource usage
- Set up proper error logging

---

## 📞 Support

For issues:
- Check Hugging Face documentation: https://huggingface.co/docs/hub/spaces
- Review deployment logs in your Space
- Test locally first before deploying
