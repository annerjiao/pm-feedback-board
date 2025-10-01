# Deployment Guide

## Option 1: Railway (Recommended - Free & Easy)

1. **Sign up for Railway**:
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Deploy from GitHub**:
   - Push your code to GitHub
   - Connect Railway to your GitHub repo
   - Railway will automatically deploy

3. **Get your URL**:
   - Railway will give you a URL like `https://your-app-name.railway.app`
   - Share this URL with anyone who needs access

## Option 2: Render (Alternative - Also Free)

1. **Sign up for Render**:
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

2. **Create a new Web Service**:
   - Connect your GitHub repo
   - Use these settings:
     - Build Command: `npm install`
     - Start Command: `node server.js`
     - Environment: Node

3. **Deploy**:
   - Render will build and deploy automatically
   - You'll get a URL like `https://your-app-name.onrender.com`

## Option 3: Heroku (Classic Option)

1. **Install Heroku CLI**:
   ```bash
   # On macOS with Homebrew
   brew install heroku/brew/heroku
   ```

2. **Login and Deploy**:
   ```bash
   heroku login
   heroku create your-pm-board-name
   git add .
   git commit -m "Deploy PM feedback board"
   git push heroku main
   ```

## Quick Deploy with Railway (Step by Step)

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub**:
   - Create a new repo on GitHub
   - Push your code:
   ```bash
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy on Railway**:
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Railway will automatically deploy!

## Environment Variables

The app will work out of the box, but you can set these environment variables if needed:

- `PORT`: Automatically set by the platform
- `NODE_ENV`: Set to 'production' automatically

## Security Notes

- The password is currently hardcoded as `bowtie1234`
- For production, consider using environment variables for the password
- The app uses in-memory storage, so data resets when the server restarts

## Sharing Your Board

Once deployed, share the URL with anyone who needs access. They'll need:
- The URL (e.g., `https://your-app.railway.app`)
- The password: `bowtie1234`

That's it! Your PM feedback board will be accessible to anyone with the link and password.
