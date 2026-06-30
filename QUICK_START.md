# 🚀 Quick Start Guide - API Checker Tool v3.0

## 📚 Table of Contents

1. [First Time Setup](#first-time-setup)
2. [Basic Usage](#basic-usage)
3. [Power User Tips](#power-user-tips)
4. [Keyboard Shortcuts](#keyboard-shortcuts)
5. [Common Workflows](#common-workflows)

---

## 🎯 First Time Setup

### Installation (5 minutes)

#### Option 1: Quick Start (Windows)

```bash
# Just double-click start.bat
start.bat
```

#### Option 2: Manual Setup

```bash
# Backend
cd backend
npm install
npm start

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

### Access the App

- Frontend: http://localhost:3000
- Backend: http://localhost:5000

---

## 📖 Basic Usage

### 1️⃣ Explore the Dashboard (30 seconds)

When you first open the app, you'll see the **Dashboard**:

- View your test statistics
- See charts and analytics
- Access quick actions

**What to do:**

- Look at the stat cards at the top
- Explore the charts (once you have data)
- Click any quick action button to jump to a tool

---

### 2️⃣ Test Your First API (1 minute)

**Step-by-step:**

1. Click on **"Status Check"** tab
2. Enter a URL: `https://jsonplaceholder.typicode.com/users`
3. Select method: `GET`
4. Click **"Check Status"** button
5. View the results with colored status badges

**What you'll see:**

- ✓ API Working badge (green)
- Status code: 200
- Response time in milliseconds
- AI-powered insights
- Response body preview

---

### 3️⃣ Save to Collections (30 seconds)

**After testing an API:**

1. Click the **"💾 Save"** button
2. Go to **"Collections"** tab
3. See your saved endpoint
4. Click ▶️ to test it again anytime

---

### 4️⃣ Try Dark Mode (5 seconds)

**Two ways to enable:**

1. Press `Ctrl+D` (or `Cmd+D` on Mac)
2. Click the 🌙/☀️ button in the header

**Your preference is saved automatically!**

---

### 5️⃣ Generate Code (30 seconds)

**To get implementation code:**

1. Enter an API endpoint in Status Checker
2. Click **"💻 Code"** button
3. Select your language (Python, JavaScript, etc.)
4. Click **"📋 Copy"** to copy to clipboard
5. Paste in your project!

---

## 💪 Power User Tips

### Collections Management

#### Save Multiple Endpoints

```
1. Test an endpoint
2. Click "💾 Save"
3. Give it a meaningful name
4. Repeat for all your APIs
```

#### Organize by Project

```
- Use naming conventions:
  ✓ "MyApp - Users API"
  ✓ "MyApp - Products API"
  ✓ "External - Weather API"
```

#### Export for Backup

```
1. Go to Collections
2. Click "📤 Export"
3. Save JSON file
4. Share with team or backup
```

---

### Load Testing Best Practices

#### Start Small

```
Total Requests: 10
Concurrency: 2
→ See how API behaves
```

#### Scale Gradually

```
Total Requests: 100
Concurrency: 10
→ Test realistic load
```

#### Stress Test

```
Total Requests: 1000
Concurrency: 50
→ Find breaking point
```

---

### History Filtering

#### Find Specific Tests

```
1. Go to History tab
2. Type URL in search: "users"
3. Select status: "Success Only"
4. Sort by: "Response Time"
```

#### Export Reports

```
1. Filter your tests
2. Click "📄 Export PDF" for presentation
3. Or "📊 Export CSV" for analysis
```

---

## ⌨️ Keyboard Shortcuts

### Essential Shortcuts

| Shortcut     | Action           | When to Use           |
| ------------ | ---------------- | --------------------- |
| `Ctrl+D`     | Toggle Dark Mode | Switch themes quickly |
| `Ctrl+K`     | Focus Search     | Jump to search/filter |
| `Ctrl+Enter` | Run Test         | Quick test execution  |
| `Enter`      | Submit Form      | Fast form submission  |

### Pro Tips

- Shortcuts work globally (any tab)
- Hold `Ctrl` (or `Cmd` on Mac)
- Combine with mouse for speed

---

## 🔄 Common Workflows

### Workflow 1: Daily API Monitoring

```
Morning Routine:
1. Open Dashboard → Check success rate
2. Go to Collections → Test saved endpoints
3. Review History → Filter "Failed" tests
4. Fix issues → Re-test
```

---

### Workflow 2: Testing New API

```
Discovery:
1. Status Check → Test endpoint
2. Security Check → Verify HTTPS/headers
3. Pricing Detector → Check if free/paid
4. Load Test → Test performance
5. Save to Collections → For future use
```

---

### Workflow 3: Batch Comparison

```
Compare Multiple APIs:
1. Go to Batch Tester
2. Paste multiple URLs (one per line)
3. Click "Test All Endpoints"
4. Compare response times and status
5. Choose the fastest/most reliable
```

---

### Workflow 4: Documentation

```
Create API Docs:
1. Test endpoint
2. Click "💻 Code" → Generate snippets
3. Copy code for documentation
4. Export History as PDF
5. Share with team
```

---

### Workflow 5: Performance Analysis

```
Investigate Slow API:
1. Dashboard → Check avg response time
2. History → Sort by "Response Time"
3. Load Test → Run stress test
4. Review insights → Read AI recommendations
5. Optimize based on findings
```

---

## 🎓 Learning Path

### Beginner (Day 1)

- ✅ Run your first API test
- ✅ Save to collections
- ✅ Try dark mode
- ✅ View test history

### Intermediate (Week 1)

- ✅ Use all 8 tools
- ✅ Organize collections
- ✅ Generate code snippets
- ✅ Run load tests
- ✅ Use keyboard shortcuts

### Advanced (Month 1)

- ✅ Master batch testing
- ✅ Analyze performance trends
- ✅ Export comprehensive reports
- ✅ Set up monitoring workflow
- ✅ Integrate generated code

---

## 📊 Tool-Specific Guides

### Status Checker

**Purpose**: Check if API is working
**When to use**: First test, daily monitoring
**Key features**: Response preview, AI insights

### Load Tester

**Purpose**: Test performance under load
**When to use**: Before production, capacity planning
**Key features**: Concurrent requests, stability score

### Security Checker

**Purpose**: Verify security posture
**When to use**: Before deploying, security audit
**Key features**: HTTPS check, header analysis

### Pricing Detector

**Purpose**: Determine cost model
**When to use**: Evaluating new APIs
**Key features**: Classification, confidence score

### Batch Tester

**Purpose**: Compare multiple endpoints
**When to use**: Choosing between options
**Key features**: Side-by-side comparison

### Collections

**Purpose**: Organize and reuse
**When to use**: Daily work, team collaboration
**Key features**: Save, edit, import/export

### History

**Purpose**: Review past tests
**When to use**: Analysis, reporting, debugging
**Key features**: Search, filter, export

### Dashboard

**Purpose**: Overview and analytics
**When to use**: Start of day, weekly review
**Key features**: Charts, stats, quick actions

---

## 🎯 Goals to Achieve

### Week 1 Goals

- [ ] Test 10+ different APIs
- [ ] Save 5+ endpoints to collections
- [ ] Run your first load test
- [ ] Generate a code snippet
- [ ] Export a report

### Month 1 Goals

- [ ] Build a collection of 20+ endpoints
- [ ] Complete security checks on all APIs
- [ ] Master keyboard shortcuts
- [ ] Run batch tests regularly
- [ ] Use dashboard for insights

---

## 💡 Tips & Tricks

### Speed Tips

1. Use keyboard shortcuts
2. Save frequently used APIs
3. Keep collections organized
4. Filter history efficiently
5. Use batch tester for bulk work

### Quality Tips

1. Always run security checks
2. Load test before production
3. Monitor response times
4. Check pricing before heavy use
5. Read AI insights carefully

### Organization Tips

1. Name collections clearly
2. Export backups regularly
3. Use consistent naming
4. Archive old collections
5. Share with team

---

## 🆘 Common Issues

### "API not responding"

✓ Check URL is correct
✓ Verify API is online
✓ Check network connection
✓ Try different method (GET/POST)

### "CORS error"

✓ This is a security feature
✓ API must allow your origin
✓ Check API documentation
✓ Contact API provider

### "Slow response times"

✓ Check your internet
✓ Try different time of day
✓ Run load test to verify
✓ Read AI insights

### "Collection not saving"

✓ Check localStorage is enabled
✓ Clear browser cache
✓ Try different browser
✓ Check disk space

---

## 🎉 You're Ready!

Now you know:

- ✅ How to test APIs
- ✅ How to use all 8 tools
- ✅ How to organize with collections
- ✅ How to use power features
- ✅ How to be productive

### Next Steps:

1. Start testing your APIs
2. Build your collection
3. Explore advanced features
4. Share with your team
5. Provide feedback

---

## 📚 Additional Resources

- **[Complete Feature List](./FEATURES.md)** - All features explained
- **[Changelog](./CHANGELOG.md)** - What's new
- **[README](./README.md)** - Full documentation

---

## 🤝 Need Help?

- Hover over buttons for tooltips
- Check empty state messages
- Read AI insights in results
- Review this guide anytime

---

**Happy Testing! 🚀**

_Built with ❤️ for developers_
