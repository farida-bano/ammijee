# 🚀 Quick Start Guide - Farida Bot

## 📋 Overview

This guide will help you get Farida Bot up and running in **under 10 minutes**. Follow these simple steps to deploy both the backend and frontend.

---

## ⚡ Quick Links

| Resource | URL |
|----------|-----|
| **Live Frontend** | https://frontend-sepia-zeta-89.vercel.app |
| **Live Backend** | https://huggingface.co/spaces/farida-bano/farida-bot |
| **GitHub Repo** | https://github.com/farida-bano/farida-bot-frontend |
| **Documentation** | [FARIDA_BOT_DOCUMENTATION.md](./FARIDA_BOT_DOCUMENTATION.md) |
| **Deployment Guide** | [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) |
| **Technical Specs** | [TECHNICAL_SPECIFICATIONS.md](./TECHNICAL_SPECIFICATIONS.md) |

---

## 🎯 Prerequisites (5 minutes)

### **1. Install Required Tools**

```bash
# Install Node.js (if not installed)
# Download from: https://nodejs.org/

# Verify installation
node --version  # Should be >= 20.0
npm --version

# Install Vercel CLI
npm install -g vercel

# Install Python (if not installed)
# Download from: https://python.org/

# Verify Python
python --version  # Should be >= 3.8
pip --version
```

### **2. Create Accounts**

- ✅ [GitHub Account](https://github.com/signup)
- ✅ [Vercel Account](https://vercel.com/signup) (sign up with GitHub)
- ✅ [Hugging Face Account](https://huggingface.co/join)

---

## 🖥️ Frontend Setup (3 minutes)

### **Step 1: Navigate to Frontend Directory**

```bash
cd website/frontend
```

### **Step 2: Install Dependencies**

```bash
# Using npm
npm install

# OR using yarn
yarn install
```

### **Step 3: Test Locally**

```bash
# Start development server
npm run start

# Visit: http://localhost:3000
```

### **Step 4: Deploy to Vercel**

```bash
# Login to Vercel
vercel login

# Link project
vercel link --scope farida-banos-projects --yes

# Deploy to production
vercel --prod
```

**✅ Done!** Your frontend is now live at: https://frontend-sepia-zeta-89.vercel.app

---

## 🤖 Backend Setup (2 minutes)

### **Step 1: Navigate to Backend Directory**

```bash
cd farida-bot
```

### **Step 2: Install Dependencies**

```bash
pip install -r requirements-hf.txt
```

### **Step 3: Test Locally**

```bash
python app.py

# Visit: http://localhost:7860
```

### **Step 4: Deploy to Hugging Face**

```bash
# Login to Hugging Face
huggingface-cli login

# Initialize git (if needed)
git init
git remote add origin https://huggingface.co/spaces/farida-bano/farida-bot

# Deploy
git add .
git commit -m "Deploy Farida Bot"
git push origin main
```

**✅ Done!** Your backend is now live at: https://huggingface.co/spaces/farida-bano/farida-bot

---

## 🧪 Verify Deployment (1 minute)

### **Test Frontend**

```bash
# Check if frontend is accessible
curl -I https://frontend-sepia-zeta-89.vercel.app

# Expected: HTTP/2 200
```

### **Test Backend**

```bash
# Check if backend is accessible
curl https://huggingface.co/spaces/farida-bano/farida-bot

# Expected: HTML response or API response
```

---

## 🎨 Customize Your Bot

### **Update Frontend Content**

```bash
cd website/frontend

# Edit homepage
nano src/pages/index.js

# Edit documentation
nano docs/intro.md

# Rebuild and deploy
npm run build
vercel --prod
```

### **Update Backend Logic**

```bash
cd farida-bot

# Edit main application
nano app.py

# Test locally
python app.py

# Deploy changes
git add .
git commit -m "Update bot logic"
git push origin main
```

---

## 🔧 Common Commands

### **Frontend Commands**

```bash
# Development
npm run start              # Start dev server
npm run build             # Build for production
npm run serve             # Serve production build

# Deployment
vercel                    # Deploy preview
vercel --prod            # Deploy production
vercel ls                # List deployments
vercel logs [url]        # View logs
```

### **Backend Commands**

```bash
# Development
python app.py            # Run locally
pip install -r requirements-hf.txt  # Install deps

# Deployment
git push origin main     # Deploy to HF
huggingface-cli login   # Login to HF
```

---

## 🐛 Troubleshooting

### **Frontend Issues**

**Problem**: Build fails
```bash
# Solution: Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Problem**: Deployment fails
```bash
# Solution: Relink project
vercel link --scope farida-banos-projects --yes
vercel --prod
```

### **Backend Issues**

**Problem**: Dependencies not installing
```bash
# Solution: Upgrade pip and retry
pip install --upgrade pip
pip install -r requirements-hf.txt
```

**Problem**: Space not building
```bash
# Solution: Check Hugging Face Space logs
# Visit: https://huggingface.co/spaces/farida-bano/farida-bot
# Click on "Logs" tab
```

---

## 📚 Next Steps

### **Learn More**

1. **Read Full Documentation**: [FARIDA_BOT_DOCUMENTATION.md](./FARIDA_BOT_DOCUMENTATION.md)
2. **Deployment Guide**: [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
3. **Technical Specs**: [TECHNICAL_SPECIFICATIONS.md](./TECHNICAL_SPECIFICATIONS.md)

### **Enhance Your Bot**

- [ ] Add custom domain
- [ ] Integrate analytics
- [ ] Add authentication
- [ ] Improve AI model
- [ ] Add more features
- [ ] Customize UI/UX

### **Join Community**

- 🌟 Star the repo: https://github.com/farida-bano/farida-bot-frontend
- 🐛 Report issues: https://github.com/farida-bano/farida-bot-frontend/issues
- 💬 Discuss: https://github.com/farida-bano/farida-bot-frontend/discussions

---

## 🎯 Quick Reference

### **Project Structure**

```
hi/
├── website/frontend/          # Frontend (Docusaurus)
│   ├── src/                  # Source code
│   ├── docs/                 # Documentation
│   ├── static/               # Static assets
│   └── package.json          # Dependencies
├── farida-bot/               # Backend (Python)
│   ├── app.py               # Main application
│   └── requirements-hf.txt  # Dependencies
└── README.md                 # Project overview
```

### **Important Files**

| File | Purpose |
|------|---------|
| `website/frontend/docusaurus.config.js` | Frontend configuration |
| `website/frontend/vercel.json` | Vercel build settings |
| `farida-bot/app.py` | Backend application |
| `farida-bot/requirements-hf.txt` | Python dependencies |

### **Environment Variables**

**Frontend** (`.env.local`):
```bash
REACT_APP_API_URL=https://huggingface.co/spaces/farida-bano/farida-bot
```

**Backend** (`.env`):
```bash
HF_TOKEN=your_token_here
MODEL_NAME=your_model_name
```

---

## 💡 Pro Tips

### **Speed Up Development**

1. **Use Hot Reload**: `npm run start` for instant updates
2. **Test Locally First**: Always test before deploying
3. **Use Environment Variables**: Keep secrets secure
4. **Monitor Logs**: Check Vercel and HF logs regularly

### **Optimize Performance**

1. **Minimize Bundle Size**: Remove unused dependencies
2. **Optimize Images**: Use WebP format
3. **Enable Caching**: Configure cache headers
4. **Use CDN**: Leverage Vercel's global CDN

### **Best Practices**

1. **Version Control**: Commit frequently with clear messages
2. **Documentation**: Keep docs up to date
3. **Testing**: Test before deploying to production
4. **Monitoring**: Set up alerts for downtime
5. **Backups**: Keep backups of important data

---

## 📞 Get Help

### **Resources**

- 📖 **Documentation**: See files in this directory
- 🐛 **Issues**: https://github.com/farida-bano/farida-bot-frontend/issues
- 💬 **Discussions**: https://github.com/farida-bano/farida-bot-frontend/discussions

### **Support Channels**

- **Vercel Support**: https://vercel.com/support
- **Hugging Face Forum**: https://discuss.huggingface.co/
- **Docusaurus Docs**: https://docusaurus.io/docs

---

## ✅ Checklist

### **Setup Complete?**

- [ ] Node.js installed (>= 20.0)
- [ ] Python installed (>= 3.8)
- [ ] Vercel CLI installed
- [ ] GitHub account created
- [ ] Vercel account created
- [ ] Hugging Face account created

### **Frontend Deployed?**

- [ ] Dependencies installed
- [ ] Local build successful
- [ ] Vercel project linked
- [ ] Production deployment successful
- [ ] Frontend URL accessible

### **Backend Deployed?**

- [ ] Dependencies installed
- [ ] Local test successful
- [ ] Hugging Face Space created
- [ ] Code pushed to Space
- [ ] Backend URL accessible

### **Integration Working?**

- [ ] Frontend loads correctly
- [ ] Backend API responds
- [ ] Chatbot interface works
- [ ] No console errors
- [ ] Mobile responsive

---

## 🎉 Success!

**Congratulations!** Your Farida Bot is now live and ready to use.

**Your URLs**:
- 🌐 Frontend: https://frontend-sepia-zeta-89.vercel.app
- 🤖 Backend: https://huggingface.co/spaces/farida-bano/farida-bot

**What's Next?**
1. Share your bot with others
2. Customize the design
3. Add new features
4. Monitor performance
5. Gather feedback

---

**Last Updated**: May 10, 2026  
**Version**: 1.0.0  
**Status**: ✅ Ready to Use

**Need Help?** Check the [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions.
