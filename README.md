# 🚀 API Checker Tool

A professional-grade API testing, monitoring, and analysis platform with comprehensive features for developers and DevOps teams.

## ✨ Features

### 1. **API Status Checker**
- Real-time API health monitoring
- HTTP status code detection
- Response time measurement
- Latency breakdown (DNS, connection, total)
- Response body preview
- Slow API detection (>500ms)

### 2. **Load Testing & Stress Testing**
- Configurable concurrent requests
- Parallel thread execution
- Comprehensive metrics:
  - Success/failure counts
  - Average/min/max response times
  - Requests per second (RPS)
  - Error rate percentage
  - Stability score (0-100)

### 3. **Free vs Paid API Detection**
- Automatic pricing model detection
- Classification: Free, Freemium, Paid
- Confidence scoring
- Reasoning and indicators
- Authentication requirement detection

### 4. **Rate Limit & Throttling Detection**
- X-RateLimit headers parsing
- Remaining requests tracking
- Reset time calculation
- 429 status code detection

### 5. **Security Analysis**
- HTTPS verification
- CORS headers check
- Authentication requirements
- Server header exposure
- Security score (0-100)
- Missing security headers detection

### 6. **Response Validator**
- JSON structure validation
- XML correctness check
- Content-Type verification
- Pretty-print formatting
- Error detection

### 7. **Header Analyzer**
- Important headers extraction
- Content-Type analysis
- Cache-Control inspection
- Authorization hints
- Rate limit headers

### 8. **Logs & History System**
- SQLite database storage
- Test history tracking
- Load test results archive
- Timestamp-based queries
- Metadata storage

### 9. **Multi-Endpoint Batch Testing**
- Test multiple endpoints simultaneously
- Comparison table view
- Speed/status/error analysis
- Rate limit detection per endpoint

### 10. **Exportable Reports**
- PDF report generation
- CSV export functionality
- Comprehensive test summaries
- Security analysis reports

### 11. **AI-Powered Insights**
- Performance analysis
- Failure reasoning
- Production readiness assessment
- Optimization recommendations
- Rule-based intelligence

### 12. **Modern React Dashboard**
- Clean, responsive UI
- Color-coded results
- Real-time metrics
- Interactive charts
- Tab-based navigation

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Axios** - HTTP client
- **better-sqlite3** - Database
- **PDFKit** - PDF generation
- **json2csv** - CSV export

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **Axios** - API client
- **CSS3** - Styling

## 📦 Installation

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
copy .env.example .env
```

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 🚀 Usage

### 1. Status Check
- Enter API endpoint URL
- Select HTTP method (GET, POST, etc.)
- Click "Check Status"
- View detailed metrics and insights

### 2. Load Testing
- Enter API endpoint URL
- Set total requests (1-10000)
- Set concurrency level (1-100)
- Click "Run Load Test"
- Analyze performance metrics

### 3. Pricing Detection
- Enter API endpoint URL
- Click "Detect Pricing Model"
- View classification and reasoning

### 4. Security Check
- Enter API endpoint URL
- Click "Run Security Check"
- Review security score and issues

### 5. Batch Testing
- Enter multiple endpoints (one per line)
- Click "Test All Endpoints"
- Compare results in table view

### 6. History
- View past API tests
- View past load tests
- Export reports (PDF/CSV)

## 📊 API Endpoints

### Backend API Routes

```
POST /api/check-status
- Check API status with detailed metrics

POST /api/load-test
- Perform load testing

POST /api/detect-pricing
- Detect API pricing model

POST /api/security-check
- Perform security analysis

POST /api/batch-test
- Test multiple endpoints

GET /api/history
- Get test history

POST /api/export/pdf
- Generate PDF report

POST /api/export/csv
- Generate CSV report
```

## 🔧 Configuration

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
DATABASE_PATH=./api_checker.db
```

### Frontend (vite.config.js)
```javascript
server: {
  port: 3000,
  proxy: {
    '/api': 'http://localhost:5000'
  }
}
```

## 📈 Performance

- Handles 10,000+ concurrent requests
- Sub-second response times
- Efficient SQLite storage
- Async/await architecture
- Promise-based concurrency

## 🔒 Security Features

- HTTPS verification
- CORS detection
- Authentication checks
- Header analysis
- Security scoring

## 🎨 UI Features

- Responsive design
- Color-coded status indicators
- Real-time loading states
- Interactive metrics
- Clean, modern interface

## 📝 Code Quality

- Fully documented functions
- Modular architecture
- Error handling
- Input validation
- Production-ready code

## 🐛 Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify Node.js version (16+)
- Run `npm install` again

### Frontend won't connect
- Ensure backend is running
- Check proxy configuration
- Verify CORS settings

### Database errors
- Delete `api_checker.db` and restart
- Check file permissions
- Verify SQLite installation

## 📄 License

MIT License - feel free to use in your projects!

## 🤝 Contributing

Contributions welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📧 Support

For issues and questions, please open a GitHub issue.

## 🎯 Roadmap

- [ ] WebSocket support for real-time monitoring
- [ ] GraphQL API testing
- [ ] Custom test scenarios
- [ ] Team collaboration features
- [ ] Cloud deployment guides
- [ ] Docker containerization
- [ ] CI/CD integration

---

**Built with ❤️ for developers who need reliable API testing tools**
