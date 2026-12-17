# 🚀 Deployment Guide - Farida Bot

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Backend Deployment (Hugging Face)](#backend-deployment)
3. [Frontend Deployment (Vercel)](#frontend-deployment)
4. [Environment Configuration](#environment-configuration)
5. [Testing Deployments](#testing-deployments)
6. [Troubleshooting](#troubleshooting)

---

## 🔧 Prerequisites

### **Required Accounts**
- ✅ GitHub account
- ✅ Vercel account (linked to GitHub)
- ✅ Hugging Face account
- ✅ Git installed locally
- ✅ Node.js >= 20.0
- ✅ Python >= 3.8

### **Required Tools**
```bash
# Install Vercel CLI
npm install -g vercel

# Install Hugging Face CLI
pip install huggingface-hub

# Verify installations
vercel --version
huggingface-cli --version
node --version
python --version
```

---

## 🤖 Backend Deployment (Hugging Face)

### **Step 1: Prepare Backend Files**

**Required Files**:
- `app.py` - Main application
- `requirements-hf.txt` - Python dependencies
- `README.md` - Space documentation

**Directory Structure**:
```
farida-bot/
├── app.py
├── requirements-hf.txt
└── README.md
```

### **Step 2: Login to Hugging Face**

```bash
# Login to Hugging Face
huggingface-cli login

# Enter your access token when prompted
```

### **Step 3: Create Hugging Face Space**

**Option A: Via Web Interface**
1. Go to https://huggingface.co/spaces
2. Click "Create new Space"
3. Fill in details:
   - **Space name**: farida-bot
   - **License**: Apache 2.0
   - **SDK**: Gradio or Streamlit
   - **Hardware**: CPU Basic (free) or GPU

**Option B: Via CLI**
```bash
# Create space
huggingface-cli repo create farida-bot --type space --space_sdk gradio

# Clone the space
git clone https://huggingface.co/spaces/farida-bano/farida-bot
cd farida-bot
```

### **Step 4: Deploy Backend**

```bash
# Navigate to backend directory
cd farida-bot

# Initialize git (if not already)
git init
git remote add origin https://huggingface.co/spaces/farida-bano/farida-bot

# Add files
git add .
git commit -m "Initial deployment"

# Push to Hugging Face
git push origin main
```

**Or use the deployment script**:
```bash
chmod +x deploy-to-hf.sh
./deploy-to-hf.sh
```

### **Step 5: Verify Backend Deployment**

1. Visit: https://huggingface.co/spaces/farida-bano/farida-bot
2. Wait for build to complete (check logs)
3. Test the API endpoints
4. Verify the interface loads correctly

---

## 🌐 Frontend Deployment (Vercel)

### **Step 1: Prepare Frontend**

**Navigate to frontend directory**:
```bash
cd website/frontend
```

**Verify configuration files exist**:
- ✅ `package.json`
- ✅ `docusaurus.config.js`
- ✅ `vercel.json`

### **Step 2: Install Dependencies**

```bash
# Using npm
npm install

# Or using yarn
yarn install
```

### **Step 3: Test Build Locally**

```bash
# Build the project
npm run build
# or
yarn build

# Test the build
npm run serve
# or
yarn serve
```

Visit `http://localhost:3000` to verify the build works.

### **Step 4: Login to Vercel**

```bash
# Login to Vercel
vercel login

# Follow the authentication prompts
```

### **Step 5: Link Project to Vercel**

```bash
# Link to existing project or create new
vercel link --scope farida-banos-projects --yes
```

**Expected Output**:
```
✓ Linked to farida-banos-projects/frontend
```

### **Step 6: Deploy to Production**

```bash
# Deploy to production
vercel --prod
```

**Expected Output**:
```
Production: https://frontend-sepia-zeta-89.vercel.app
Deployment: https://frontend-m571zrdxa-farida-banos-projects.vercel.app
```

### **Step 7: Verify Frontend Deployment**

1. Visit production URL: https://frontend-sepia-zeta-89.vercel.app
2. Check all pages load correctly
3. Test navigation
4. Verify chatbot integration (if applicable)

---

## ⚙️ Environment Configuration

### **Frontend Environment Variables**

Create `.env.local` file in `website/frontend/`:
```bash
# API Configuration
REACT_APP_API_URL=https://huggingface.co/spaces/farida-bano/farida-bot
REACT_APP_API_KEY=your_api_key_here

# Analytics (optional)
REACT_APP_GA_ID=your_google_analytics_id
```

**Add to Vercel**:
```bash
# Add environment variable
vercel env add REACT_APP_API_URL production

# Pull environment variables
vercel env pull
```

### **Backend Environment Variables**

Create `.env` file in `farida-bot/`:
```bash
# Hugging Face Configuration
HF_TOKEN=your_hugging_face_token
MODEL_NAME=your_model_name

# API Configuration
API_PORT=7860
DEBUG=False
```

**Add to Hugging Face Space**:
1. Go to Space Settings
2. Navigate to "Variables and secrets"
3. Add each environment variable
4. Restart the space

---

## 🧪 Testing Deployments

### **Backend Testing**

```bash
# Test API endpoint
curl https://huggingface.co/spaces/farida-bano/farida-bot/api/health

# Test with sample input
curl -X POST https://huggingface.co/spaces/farida-bano/farida-bot/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, Farida!"}'
```

### **Frontend Testing**

```bash
# Check deployment status
vercel ls

# View deployment logs
vercel logs https://frontend-sepia-zeta-89.vercel.app

# Inspect deployment
vercel inspect https://frontend-sepia-zeta-89.vercel.app
```

**Manual Testing Checklist**:
- [ ] Homepage loads correctly
- [ ] Navigation works
- [ ] All pages are accessible
- [ ] Chatbot interface appears
- [ ] API connection works
- [ ] Mobile responsive design
- [ ] No console errors

---

## 🐛 Troubleshooting

### **Common Backend Issues**

**Issue 1: Build fails on Hugging Face**
```bash
# Check logs in Hugging Face Space
# Verify requirements-hf.txt has correct dependencies
# Ensure Python version compatibility
```

**Issue 2: API not responding**
```bash
# Check Space status (running/building/error)
# Verify environment variables are set
# Check Space logs for errors
# Restart the Space
```

**Issue 3: Out of memory**
```bash
# Upgrade to better hardware tier
# Optimize model loading
# Reduce batch size
```

### **Common Frontend Issues**

**Issue 1: "Project was deleted or transferred"**
```bash
# Solution: Relink the project
vercel link --scope farida-banos-projects --yes
vercel --prod
```

**Issue 2: Build fails on Vercel**
```bash
# Check build logs in Vercel dashboard
# Verify package.json scripts
# Test build locally first
npm run build

# Clear cache and rebuild
vercel --prod --force
```

**Issue 3: Environment variables not working**
```bash
# Verify variables are set in Vercel dashboard
# Pull latest environment variables
vercel env pull

# Redeploy after adding variables
vercel --prod
```

**Issue 4: Old deployment returns 410 GONE**
```bash
# This is normal - preview deployments expire
# Use the latest production URL
# Update all references to new URL
```

### **Deployment Verification**

```bash
# Check Vercel deployment status
vercel ls

# Check specific deployment
vercel inspect [deployment-url]

# View recent deployments
vercel ls --limit 10

# Check build logs
vercel logs [deployment-url]
```

---

## 🔄 Continuous Deployment

### **Automatic Deployment Setup**

**GitHub Integration**:
1. Connect repository to Vercel
2. Enable automatic deployments
3. Configure branch settings:
   - **Production**: `main` branch
   - **Preview**: All other branches

**Deployment Triggers**:
- ✅ Push to main → Production deployment
- ✅ Pull request → Preview deployment
- ✅ Manual trigger → Custom deployment

### **Deployment Workflow**

```bash
# 1. Make changes locally
git add .
git commit -m "Update feature"

# 2. Push to GitHub
git push origin main

# 3. Vercel automatically deploys
# Monitor at: https://vercel.com/farida-banos-projects/frontend

# 4. Verify deployment
# Visit: https://frontend-sepia-zeta-89.vercel.app
```

---

## 📊 Monitoring & Maintenance

### **Vercel Dashboard**
- Monitor deployment status
- View build logs
- Check analytics
- Manage domains
- Configure environment variables

**Dashboard URL**: https://vercel.com/farida-banos-projects/frontend

### **Hugging Face Space**
- Monitor Space status
- View logs
- Check resource usage
- Manage settings
- Update environment variables

**Space URL**: https://huggingface.co/spaces/farida-bano/farida-bot

---

## 🎯 Deployment Checklist

### **Pre-Deployment**
- [ ] Code tested locally
- [ ] Dependencies updated
- [ ] Environment variables configured
- [ ] Build succeeds locally
- [ ] No console errors
- [ ] Documentation updated

### **Backend Deployment**
- [ ] Hugging Face Space created
- [ ] Code pushed to Space
- [ ] Build completed successfully
- [ ] API endpoints tested
- [ ] Environment variables set
- [ ] Space is running

### **Frontend Deployment**
- [ ] Vercel project linked
- [ ] Build succeeds on Vercel
- [ ] Production URL accessible
- [ ] All pages load correctly
- [ ] API integration works
- [ ] Mobile responsive

### **Post-Deployment**
- [ ] Production URLs documented
- [ ] README.md updated
- [ ] Team notified
- [ ] Monitoring configured
- [ ] Backup created
- [ ] Rollback plan ready

---

## 🔗 Quick Reference

### **Production URLs**
- **Frontend**: https://frontend-sepia-zeta-89.vercel.app
- **Backend**: https://huggingface.co/spaces/farida-bano/farida-bot
- **GitHub**: https://github.com/farida-bano/farida-bot-frontend

### **Useful Commands**
```bash
# Vercel
vercel --prod                    # Deploy to production
vercel ls                        # List deployments
vercel logs [url]               # View logs
vercel inspect [url]            # Inspect deployment
vercel env pull                 # Pull environment variables

# Hugging Face
huggingface-cli login           # Login
git push origin main            # Deploy to Space

# Local Development
npm run start                   # Start dev server
npm run build                   # Build for production
npm run serve                   # Serve production build
```

---

**Last Updated**: May 10, 2026  
**Status**: ✅ Both deployments live and operational
