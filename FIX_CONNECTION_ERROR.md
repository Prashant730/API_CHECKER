# 🔧 Fix Connection Error - Quick Guide

## ❌ Error: "Failed to load resource: net::ERR_CONNECTION_REFUSED"

This error means the **backend server is not running**.

---

## ✅ SOLUTION - Follow These Steps:

### Option 1: Use start.bat (Easiest)

1. **Close all terminal windows** that might be running the app
2. **Double-click** `start.bat` in the project root
3. **Wait 5-10 seconds** for both servers to start
4. **Open browser**: http://localhost:3000

### Option 2: Manual Start

#### Step 1: Start Backend

```bash
cd backend
npm install
npm start
```

Wait until you see:

```
🚀 API Checker Backend running on port 3001
```

#### Step 2: Start Frontend (New Terminal)

```bash
cd frontend
npm install
npm run dev
```

Wait until you see:

```
Local: http://localhost:3000
```

#### Step 3: Open Browser

Open: http://localhost:3000

---

## 🔍 Troubleshooting

### Backend won't start?

**Check 1: Port 3001 in use?**

```bash
# Windows
netstat -ano | findstr :3001

# If something is using port 3001, kill it:
taskkill /PID <PID_NUMBER> /F
```

**Check 2: Dependencies installed?**

```bash
cd backend
npm install
```

**Check 3: .env file exists?**

```bash
# Check if backend/.env exists
# If not, create it with:
PORT=3001
NODE_ENV=development
DATABASE_PATH=./api_checker.json
```

### Frontend won't connect?

**Check 1: Backend is running?**

- Open: http://localhost:3001/health
- Should see: `{"status":"OK","timestamp":"..."}`

**Check 2: Port 3000 in use?**

```bash
netstat -ano | findstr :3000
```

**Check 3: Clear browser cache**

- Press `Ctrl+Shift+Delete`
- Clear cache
- Reload page

---

## ✅ Verification Checklist

Before opening the app, verify:

- [ ] Backend running on port 3001
- [ ] Frontend running on port 3000
- [ ] http://localhost:3001/health returns OK
- [ ] No port conflicts
- [ ] Both npm install commands completed

---

## 📝 Quick Commands

### Kill All Node Processes (if stuck)

```bash
# Windows
taskkill /F /IM node.exe

# Then restart with start.bat
```

### Test Backend Directly

```bash
# Should return: {"status":"OK","timestamp":"..."}
curl http://localhost:3001/health
```

### Test API History Endpoint

```bash
# Should return: {"apiTests":[],"loadTests":[]}
curl http://localhost:3001/api/history?limit=100
```

---

## 🎯 Common Issues

### Issue 1: "EADDRINUSE" - Port Already in Use

**Solution**: Kill the process using that port or change the port

### Issue 2: "Cannot find module"

**Solution**: Run `npm install` in that directory

### Issue 3: Backend starts but crashes immediately

**Solution**: Check backend terminal for error messages

### Issue 4: CORS errors

**Solution**: Make sure both servers are running and on correct ports

---

## 📊 Expected Output

### Backend Terminal Should Show:

```
> api-checker-backend@1.0.0 start
> node src/server.js

✅ Database initialized
🚀 API Checker Backend running on port 3001
📊 Environment: development
```

### Frontend Terminal Should Show:

```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

---

## 🆘 Still Not Working?

1. **Restart your computer** (clears all ports)
2. **Run start.bat again**
3. **Check Windows Firewall** (allow Node.js)
4. **Try a different browser**
5. **Check antivirus** (might block local servers)

---

## ✅ Success Indicators

When everything is working:

- ✅ Backend terminal shows "running on port 3001"
- ✅ Frontend terminal shows "Local: http://localhost:3000"
- ✅ Browser opens dashboard without errors
- ✅ Dashboard loads with stats (even if 0)
- ✅ No red errors in browser console

---

**Need more help? Check the browser console for specific error messages!**
