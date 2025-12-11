# ⚡ Quick Start Guide - API Checker Tool

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies

**Option A - Automated (Windows):**
```bash
# Just double-click this file:
start.bat
```

**Option B - Manual:**
```bash
# Terminal 1 - Backend
cd backend
npm install
npm start

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev
```

### Step 2: Open Browser
```
http://localhost:3000
```

### Step 3: Test Your First API
1. Click "🔍 Status Check" tab
2. Enter: `https://jsonplaceholder.typicode.com/posts/1`
3. Click "Check Status"
4. View results! ✅

---

## 📋 Quick Reference

### Test URLs (Copy & Paste)

**Working API:**
```
https://jsonplaceholder.typicode.com/posts/1
```

**Slow API:**
```
https://httpbin.org/delay/2
```

**Error API:**
```
https://httpbin.org/status/404
```

**Batch Test (paste all):**
```
https://jsonplaceholder.typicode.com/posts/1
https://jsonplaceholder.typicode.com/users/1
https://jsonplaceholder.typicode.com/comments/1
https://api.github.com/users/github
```

---

## 🎯 Feature Quick Access

### 1. Status Check (Tab 1)
- Enter URL
- Select method (GET/POST/etc)
- Click "Check Status"
- See: status code, response time, body preview

### 2. Load Test (Tab 2)
- Enter URL
- Set requests: 100
- Set concurrency: 10
- Click "Run Load Test"
- See: success rate, RPS, stability score

### 3. Pricing Detection (Tab 3)
- Enter URL
- Click "Detect Pricing Model"
- See: Free/Freemium/Paid classification

### 4. Security Check (Tab 4)
- Enter URL
- Click "Run Security Check"
- See: security score, HTTPS status, issues

### 5. Batch Test (Tab 5)
- Enter multiple URLs (one per line)
- Click "Test All Endpoints"
- See: comparison table

### 6. History (Tab 6)
- View past tests
- Export PDF/CSV
- Click "Refresh" to update

---

## 🔧 Common Commands

### Start Backend
```bash
cd backend
npm start
```

### Start Frontend
```bash
cd frontend
npm run dev
```

### Stop Servers
```
Press Ctrl+C in terminal
```

### Reinstall Dependencies
```bash
# Backend
cd backend
rmdir /s /q node_modules
npm install

# Frontend
cd frontend
rmdir /s /q node_modules
npm install
```

---

## 🐛 Quick Troubleshooting

### "Port already in use"
```bash
# Kill process on port 5000 (backend)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Kill process on port 3000 (frontend)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### "Cannot connect to backend"
1. Check backend is running (Terminal 1)
2. Check URL: http://localhost:5000/health
3. Restart backend: Ctrl+C, then `npm start`

### "Module not found"
```bash
cd backend
npm install

cd frontend
npm install
```

---

## 📊 Quick Test Scenarios

### Scenario 1: Basic Status Check (30 seconds)
1. Go to Status Check tab
2. Enter: `https://jsonplaceholder.typicode.com/posts/1`
3. Click "Check Status"
4. ✅ Should show: 200 OK, ~200-500ms response time

### Scenario 2: Load Test (2 minutes)
1. Go to Load Test tab
2. Enter: `https://jsonplaceholder.typicode.com/posts/1`
3. Set: 100 requests, 10 concurrency
4. Click "Run Load Test"
5. ✅ Should show: >90% success rate, stability score >80

### Scenario 3: Batch Test (1 minute)
1. Go to Batch Test tab
2. Paste:
   ```
   https://jsonplaceholder.typicode.com/posts/1
   https://jsonplaceholder.typicode.com/users/1
   https://jsonplaceholder.typicode.com/comments/1
   ```
3. Click "Test All Endpoints"
4. ✅ Should show: All working, comparison table

---

## 🎨 UI Color Guide

- 🟢 **Green** = Success, good performance
- 🟡 **Yellow** = Warning, moderate issues
- 🔴 **Red** = Error, critical problems
- 🔵 **Blue** = Information, insights

---

## 📁 Important Files

```
📂 Project Root
├── 📄 README.md              ← Main documentation
├── 📄 INSTALLATION.md        ← Detailed setup
├── 📄 FEATURES.md            ← All features explained
├── 📄 TESTING_GUIDE.md       ← Test scenarios
├── 📄 API_DOCUMENTATION.md   ← API reference
├── 📄 QUICK_START.md         ← This file
├── 📄 start.bat              ← Auto-start script
├── 📂 backend/               ← Node.js backend
└── 📂 frontend/              ← React frontend
```

---

## 💡 Pro Tips

1. **Keep both terminals open** while using the app
2. **Use Ctrl+C** to stop servers gracefully
3. **Check browser console (F12)** for frontend errors
4. **Check terminal** for backend errors
5. **Start with small load tests** (50 requests, 5 concurrency)
6. **Export reports** after important tests
7. **Use batch test** for multiple related endpoints
8. **Check history** to track performance over time

---

## 🎯 Next Steps

After quick start:
1. ✅ Read [FEATURES.md](FEATURES.md) for detailed features
2. ✅ Try [TESTING_GUIDE.md](TESTING_GUIDE.md) scenarios
3. ✅ Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API details
4. ✅ Explore all 6 tabs in the dashboard
5. ✅ Test with your own APIs

---

## 📞 Need Help?

1. Check [INSTALLATION.md](INSTALLATION.md) for setup issues
2. Check [TESTING_GUIDE.md](TESTING_GUIDE.md) for test examples
3. Check [README.md](README.md) for general info
4. Check browser console (F12) for errors
5. Check terminal output for backend errors

---

## ✅ Verification Checklist

- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] Can access dashboard in browser
- [ ] Status check works with test URL
- [ ] All 6 tabs are visible
- [ ] No errors in terminal
- [ ] No errors in browser console

---

**You're all set! Start testing APIs! 🚀**

**Estimated setup time: 5 minutes**
**First test: 30 seconds**
**Full feature exploration: 30 minutes**
