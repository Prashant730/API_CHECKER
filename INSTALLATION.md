# 📦 Installation Guide - API Checker Tool

## Quick Start (Windows)

### Option 1: Automated Setup (Recommended)

Simply double-click `start.bat` in the root directory. This will:
1. Install all backend dependencies
2. Install all frontend dependencies
3. Start the backend server
4. Start the frontend server

### Option 2: Manual Setup

Follow these steps for manual installation:

## Step-by-Step Installation

### 1. Prerequisites

Ensure you have the following installed:
- **Node.js 16+** (Download from https://nodejs.org/)
- **npm** (comes with Node.js)

Verify installation:
```bash
node --version
npm --version
```

### 2. Backend Setup

Open Command Prompt or PowerShell and navigate to the backend directory:

```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create environment file:
```bash
copy .env.example .env
```

Start the backend server:
```bash
npm start
```

You should see:
```
✅ Database initialized
🚀 API Checker Backend running on port 5000
📊 Environment: development
```

**Keep this terminal window open!**

### 3. Frontend Setup

Open a **NEW** Command Prompt or PowerShell window and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the frontend development server:
```bash
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### 4. Access the Application

Open your web browser and navigate to:
```
http://localhost:3000
```

You should see the API Checker Tool dashboard!

## 🔧 Configuration

### Backend Configuration

Edit `backend/.env`:
```env
PORT=5000                    # Backend server port
NODE_ENV=development         # Environment (development/production)
DATABASE_PATH=./api_checker.db  # SQLite database path
```

### Frontend Configuration

Edit `frontend/vite.config.js` if you need to change ports:
```javascript
server: {
  port: 3000,  // Change frontend port here
  proxy: {
    '/api': 'http://localhost:5000'  // Backend URL
  }
}
```

## 🧪 Testing the Installation

### Test Backend

Open a browser or use curl:
```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "status": "OK",
  "timestamp": "2024-XX-XXTXX:XX:XX.XXXZ"
}
```

### Test Frontend

Navigate to `http://localhost:3000` and try:
1. Click on "Status Check" tab
2. Enter a test URL: `https://jsonplaceholder.typicode.com/posts/1`
3. Click "Check Status"
4. You should see detailed API metrics!

## 📦 Dependencies

### Backend Dependencies
- express: ^4.18.2
- cors: ^2.8.5
- axios: ^1.6.2
- better-sqlite3: ^9.2.2
- dotenv: ^16.3.1
- pdfkit: ^0.13.0
- json2csv: ^6.0.0-alpha.2

### Frontend Dependencies
- react: ^18.2.0
- react-dom: ^18.2.0
- axios: ^1.6.2
- recharts: ^2.10.3
- react-icons: ^4.12.0
- vite: ^5.0.8

## 🐛 Troubleshooting

### Port Already in Use

**Backend (Port 5000):**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

**Frontend (Port 3000):**
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID> /F
```

### Module Not Found Errors

Delete node_modules and reinstall:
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

### SQLite Installation Issues

If you encounter SQLite errors:
```bash
cd backend
npm rebuild better-sqlite3
```

### CORS Errors

Ensure backend is running before starting frontend. Check that the proxy configuration in `vite.config.js` points to the correct backend URL.

### Build Errors

Clear cache and rebuild:
```bash
# Frontend
cd frontend
rmdir /s /q node_modules
rmdir /s /q dist
npm install
npm run dev
```

## 🚀 Production Deployment

### Build Frontend for Production

```bash
cd frontend
npm run build
```

This creates an optimized build in the `dist/` directory.

### Run Backend in Production

```bash
cd backend
set NODE_ENV=production
npm start
```

### Serve Frontend Build

You can serve the frontend build using:
- **Nginx**
- **Apache**
- **Node.js static server**
- **Vercel/Netlify** (for frontend only)

## 🔒 Security Notes

For production deployment:
1. Change default ports
2. Enable HTTPS
3. Set strong CORS policies
4. Use environment variables for sensitive data
5. Implement rate limiting
6. Add authentication if needed

## 📊 System Requirements

### Minimum Requirements
- **OS:** Windows 10+, macOS 10.15+, Linux
- **RAM:** 2GB
- **Disk Space:** 500MB
- **Node.js:** 16.x or higher

### Recommended Requirements
- **OS:** Windows 11, macOS 12+, Ubuntu 20.04+
- **RAM:** 4GB+
- **Disk Space:** 1GB
- **Node.js:** 18.x or higher

## 🎯 Next Steps

After successful installation:
1. Read the [README.md](README.md) for feature documentation
2. Try the example API endpoints
3. Run load tests with different configurations
4. Explore security checks
5. Export reports in PDF/CSV format

## 💡 Tips

- Keep both terminal windows open while using the app
- Use `Ctrl+C` to stop servers
- Check browser console for frontend errors
- Check terminal for backend errors
- Database file (`api_checker.db`) stores all test history

## 📞 Support

If you encounter issues:
1. Check this troubleshooting guide
2. Review error messages in terminal
3. Check browser console (F12)
4. Ensure all dependencies are installed
5. Verify Node.js version compatibility

---

**Happy Testing! 🚀**
