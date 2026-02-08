# Deployment Guide

This guide will help you deploy your Personal Blog API to a production-ready platform.

## Deployment Options

### Option 1: Deploy to Render (Recommended)

**Render** offers a free tier and is easy to deploy with GitHub integration.

#### Steps:

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/personal-blog-api.git
   git push -u origin main
   ```

2. **Create a Render Account**
   - Go to [render.com](https://render.com/)
   - Sign up with your GitHub account

3. **Create a New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the personal-blog-api repo

4. **Configure the Service**
   - **Name**: `personal-blog-api`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Select "Free" (or paid as needed)

5. **Add Environment Variables**
   - Under "Environment", add:
     ```
     MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/personal-blog?retryWrites=true&w=majority
     JWT_SECRET=your_super_secret_jwt_key_here
     PORT=5000
     ```
   - Click "Create Web Service"

6. **Wait for Deployment**
   - Render will automatically build and deploy your app
   - Your app will be live at: `https://your-app-name.onrender.com`

---

### Option 2: Deploy to Railway

**Railway** is another simple and free platform.

#### Steps:

1. **Push code to GitHub** (same as Option 1, steps 1)

2. **Create a Railway Account**
   - Go to [railway.app](https://railway.app/)
   - Sign up with GitHub

3. **Deploy from GitHub**
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your personal-blog-api repository
   - Railway will auto-detect it's a Node.js app

4. **Add Environment Variables**
   - In the project dashboard, go to "Variables"
   - Add:
     ```
     MONGO_URI=mongodb+srv://username:password@cluster...
     JWT_SECRET=your_super_secret_jwt_key_here
     PORT=5000
     ```

5. **Automatic Deployment**
   - Railway automatically deploys when you push to GitHub
   - Your app will be live at the provided URL

---

### Option 3: Deploy to Replit

**Replit** is beginner-friendly with built-in database options.

#### Steps:

1. **Create Replit Account**
   - Go to [replit.com](https://replit.com/)
   - Sign up

2. **Import from GitHub**
   - Click "Create" → "Import from GitHub"
   - Paste your repository URL

3. **Configure Environment**
   - In the ".env" tab, add your variables
   - Replit will handle Node.js setup automatically

4. **Run the Server**
   - Click "Run" button
   - Your app is live at the provided URL

---

## Post-Deployment Checklist

After deploying, ensure:

- [ ] MongoDB connection is working
- [ ] All API endpoints are accessible
- [ ] Authentication (register/login) works
- [ ] CRUD operations on posts work
- [ ] Environment variables are securely set
- [ ] Logs show no errors

### Test Your Deployed API

```bash
curl https://your-deployed-url/api/inspiration/quote
```

Should return a random quote.

---

## Common Issues & Solutions

### Issue: "Cannot GET /"
**Solution**: Make sure `express.static()` is configured correctly and index.html exists in the client folder.

### Issue: MongoDB Connection Error
**Solution**: 
- Verify MongoDB Atlas connection string is correct
- Check that your IP is whitelisted in MongoDB Atlas Network Access
- For deployed apps, add the deployment IP to MongoDB whitelist

### Issue: JWT Token Invalid
**Solution**: Ensure `JWT_SECRET` environment variable is set identically on deployed platform

### Issue: CORS Errors
**Solution**: Add CORS middleware to `server.js`:
```javascript
const cors = require('cors');
app.use(cors());
```

---

## Monitoring & Logs

### Render
- View logs in the "Logs" tab of your service dashboard

### Railway
- Monitor in the "Deployments" section

### Replit
- Logs appear in the Console during runtime

---

## Database Backups

MongoDB Atlas automatically handles backups. To do a manual export:

1. Go to MongoDB Atlas Dashboard
2. Click "Data Tools" → "Export Data"
3. Choose your database and collection
4. Download the exported JSON/CSV file

---

## Scaling Your Deployment

As your app grows, consider:

- **Upgrade Render/Railway plan** for better performance
- **Implement caching** (Redis)
- **Add CDN** for static assets
- **Optimize MongoDB queries** with indexing
- **Rate limiting** to prevent abuse

---

## SSL/HTTPS

All major deployment platforms (Render, Railway, Replit) provide free SSL certificates by default. Your API is automatically secured with HTTPS.

---

## Next Steps

After deployment:
1. Share your API URL with users
2. Monitor uptime and performance
3. Keep dependencies updated
4. Regularly backup your database
5. Implement additional features based on feedback
