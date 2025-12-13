# API Checker - Deployment Guide for Render.com

## Quick Deploy (One-Click)

1. **Push your code to GitHub**:

   ```bash
   git add .
   git commit -m "Prepare for Render deployment"
   git push origin main
   ```

2. **Deploy on Render**:

   - Go to [render.com](https://render.com) and sign in with GitHub
   - Click "New" → "Blueprint"
   - Connect your `API_CHECKER` repository
   - Render will detect `render.yaml` and set up both services automatically
   - Wait for both services to deploy (takes 5-10 minutes)

3. **Update URLs** (After first deployment):
   - Note your backend URL: `https://api-checker-backend.onrender.com`
   - Note your frontend URL: `https://api-checker-frontend.onrender.com`
   - In Render dashboard, go to backend service → Environment
   - Add: `FRONTEND_URL` = `https://api-checker-frontend.onrender.com`

## Manual Deploy (Alternative)

### Backend Service

1. In Render dashboard: New → Web Service
2. Connect your GitHub repo
3. Configure:
   - **Name**: `api-checker-backend`
   - **Root Directory**: `backend`
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `NODE_ENV` = `production`
     - `PORT` = `3001`
     - `FRONTEND_URL` = (add after deploying frontend)

### Frontend Service

1. In Render dashboard: New → Static Site
2. Connect your GitHub repo
3. Configure:
   - **Name**: `api-checker-frontend`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
   - **Environment Variables**:
     - `VITE_API_URL` = `https://api-checker-backend.onrender.com/api`

## Important Notes

- **Free tier limitations**: Services may sleep after 15 minutes of inactivity
- **First request**: May take 30-60 seconds to wake up sleeping service
- **Database**: SQLite database will be stored in service (resets on redeploy)
- **Custom domains**: Can be added in Render dashboard (Settings → Custom Domain)

## Troubleshooting

1. **CORS errors**: Make sure `FRONTEND_URL` is set in backend environment
2. **API not responding**: Check backend logs in Render dashboard
3. **Build failures**: Check the build logs for missing dependencies

## Your URLs

- **Frontend**: https://api-checker-frontend.onrender.com
- **Backend API**: https://api-checker-backend.onrender.com/api
- **Health Check**: https://api-checker-backend.onrender.com/health

---

**Ready to deploy!** Just push to GitHub and follow the Quick Deploy steps.
