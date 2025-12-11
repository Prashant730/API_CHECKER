# 📡 API Documentation - Backend Endpoints

Base URL: `http://localhost:5000/api`

## Table of Contents
1. [Health Check](#health-check)
2. [Check API Status](#check-api-status)
3. [Load Test](#load-test)
4. [Detect Pricing](#detect-pricing)
5. [Security Check](#security-check)
6. [Batch Test](#batch-test)
7. [Get History](#get-history)
8. [Export PDF](#export-pdf)
9. [Export CSV](#export-csv)

---

## Health Check

Check if the backend server is running.

**Endpoint:** `GET /health`

**Request:**
```bash
curl http://localhost:5000/health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-12-07T10:30:00.000Z"
}
```

---

## Check API Status

Check the status and health of an API endpoint with detailed metrics.

**Endpoint:** `POST /api/check-status`

**Request Body:**
```json
{
  "url": "https://api.example.com/endpoint",
  "method": "GET",
  "headers": {},
  "body": null
}
```

**Parameters:**
- `url` (string, required): The API endpoint URL to check
- `method` (string, optional): HTTP method (GET, POST, PUT, DELETE, PATCH). Default: "GET"
- `headers` (object, optional): Custom headers to include in the request
- `body` (any, optional): Request body for POST/PUT/PATCH requests

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/check-status \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://jsonplaceholder.typicode.com/posts/1",
    "method": "GET"
  }'
```

**Response:**
```json
{
  "url": "https://jsonplaceholder.typicode.com/posts/1",
  "method": "GET",
  "isWorking": true,
  "statusCode": 200,
  "responseTime": 245,
  "latency": {
    "dns": 0,
    "connection": 0,
    "total": 245
  },
  "responseBody": "{\"userId\":1,\"id\":1,\"title\":\"...\"}",
  "isSlow": false,
  "error": null,
  "headers": {
    "content-type": "application/json",
    "cache-control": "max-age=43200"
  },
  "timestamp": "2024-12-07T10:30:00.000Z",
  "rateLimit": {
    "detected": false,
    "limit": null,
    "remaining": null,
    "reset": null,
    "resetTime": null
  },
  "validation": {
    "isValid": true,
    "format": "json",
    "errors": [],
    "parsed": { "userId": 1, "id": 1, "title": "..." }
  },
  "insights": [
    {
      "type": "success",
      "category": "performance",
      "message": "API has good response time (<500ms).",
      "recommendation": "Performance is acceptable for most use cases."
    }
  ]
}
```

---

## Load Test

Perform load testing with configurable concurrency.

**Endpoint:** `POST /api/load-test`

**Request Body:**
```json
{
  "url": "https://api.example.com/endpoint",
  "totalRequests": 100,
  "concurrency": 10,
  "method": "GET"
}
```

**Parameters:**
- `url` (string, required): The API endpoint URL to test
- `totalRequests` (number, optional): Total number of requests to send. Default: 100
- `concurrency` (number, optional): Number of parallel requests. Default: 10
- `method` (string, optional): HTTP method. Default: "GET"

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/load-test \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://jsonplaceholder.typicode.com/posts/1",
    "totalRequests": 100,
    "concurrency": 10
  }'
```

**Response:**
```json
{
  "url": "https://jsonplaceholder.typicode.com/posts/1",
  "totalRequests": 100,
  "concurrency": 10,
  "successCount": 98,
  "failedCount": 2,
  "avgResponseTime": 234,
  "minResponseTime": 180,
  "maxResponseTime": 450,
  "requestsPerSecond": 42.5,
  "errorRate": 2.0,
  "stabilityScore": 88,
  "totalTime": 2.35,
  "timestamp": "2024-12-07T10:30:00.000Z",
  "insights": [
    {
      "type": "success",
      "category": "stability",
      "message": "High stability score. API handles concurrent requests well.",
      "recommendation": "Suitable for production use with proper monitoring."
    }
  ]
}
```

---

## Detect Pricing

Detect if an API is free, freemium, or paid.

**Endpoint:** `POST /api/detect-pricing`

**Request Body:**
```json
{
  "url": "https://api.example.com/endpoint"
}
```

**Parameters:**
- `url` (string, required): The API endpoint URL to analyze

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/detect-pricing \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://api.github.com/user"
  }'
```

**Response:**
```json
{
  "classification": "Freemium",
  "confidence": 75,
  "reasoning": [
    "Returns 401/403 - requires authentication",
    "Has rate limiting headers",
    "Likely freemium - has rate limits and auth"
  ],
  "indicators": {
    "requiresAuth": true,
    "hasRateLimit": true,
    "authErrors": true,
    "pricingKeywords": false
  }
}
```

**Classification Types:**
- `Free`: No authentication required, may have rate limits
- `Freemium`: Free tier available with limitations
- `Paid`: Requires payment or subscription
- `Unknown`: Insufficient data to determine

---

## Security Check

Perform comprehensive security analysis.

**Endpoint:** `POST /api/security-check`

**Request Body:**
```json
{
  "url": "https://api.example.com/endpoint"
}
```

**Parameters:**
- `url` (string, required): The API endpoint URL to analyze

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/security-check \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://api.github.com/users/github"
  }'
```

**Response:**
```json
{
  "score": 75,
  "rating": "Good",
  "isHttps": true,
  "hasCors": true,
  "requiresAuth": false,
  "serverExposed": true,
  "issues": [
    "Server header exposed: GitHub.com",
    "Missing security header: strict-transport-security"
  ],
  "headers": {
    "server": "GitHub.com",
    "content-type": "application/json",
    "access-control-allow-origin": "*"
  }
}
```

**Security Ratings:**
- `Good`: Score 80-100
- `Fair`: Score 60-79
- `Poor`: Score 0-59

---

## Batch Test

Test multiple API endpoints simultaneously.

**Endpoint:** `POST /api/batch-test`

**Request Body:**
```json
{
  "endpoints": [
    "https://api.example.com/endpoint1",
    "https://api.example.com/endpoint2",
    "https://api.example.com/endpoint3"
  ]
}
```

**Parameters:**
- `endpoints` (array, required): Array of API endpoint URLs to test

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/batch-test \
  -H "Content-Type: application/json" \
  -d '{
    "endpoints": [
      "https://jsonplaceholder.typicode.com/posts/1",
      "https://jsonplaceholder.typicode.com/users/1",
      "https://jsonplaceholder.typicode.com/comments/1"
    ]
  }'
```

**Response:**
```json
{
  "results": [
    {
      "endpoint": "https://jsonplaceholder.typicode.com/posts/1",
      "status": 200,
      "responseTime": 234,
      "isWorking": true,
      "isSlow": false,
      "rateLimit": {
        "detected": false
      },
      "error": null
    },
    {
      "endpoint": "https://jsonplaceholder.typicode.com/users/1",
      "status": 200,
      "responseTime": 189,
      "isWorking": true,
      "isSlow": false,
      "rateLimit": {
        "detected": false
      },
      "error": null
    }
  ]
}
```

---

## Get History

Retrieve test history from the database.

**Endpoint:** `GET /api/history`

**Query Parameters:**
- `limit` (number, optional): Maximum number of records to return. Default: 50

**Example Request:**
```bash
curl http://localhost:5000/api/history?limit=20
```

**Response:**
```json
{
  "apiTests": [
    {
      "id": 1,
      "timestamp": "2024-12-07T10:30:00.000Z",
      "url": "https://jsonplaceholder.typicode.com/posts/1",
      "method": "GET",
      "status_code": 200,
      "response_time": 234,
      "is_success": 1,
      "error_message": null,
      "test_type": "status_check",
      "metadata": {
        "rateLimit": { "detected": false },
        "validation": { "isValid": true, "format": "json" }
      }
    }
  ],
  "loadTests": [
    {
      "id": 1,
      "timestamp": "2024-12-07T10:35:00.000Z",
      "url": "https://jsonplaceholder.typicode.com/posts/1",
      "total_requests": 100,
      "concurrency": 10,
      "success_count": 98,
      "failed_count": 2,
      "avg_response_time": 234,
      "min_response_time": 180,
      "max_response_time": 450,
      "requests_per_second": 42.5,
      "error_rate": 2.0,
      "stability_score": 88,
      "metadata": {}
    }
  ]
}
```

---

## Export PDF

Generate a PDF report of test results.

**Endpoint:** `POST /api/export/pdf`

**Request Body:**
```json
{
  "data": {
    "statusCheck": { /* status check result */ },
    "loadTest": { /* load test result */ },
    "security": { /* security check result */ },
    "pricing": { /* pricing detection result */ }
  }
}
```

**Parameters:**
- `data` (object, required): Test results to include in the report
  - `statusCheck` (object, optional): Status check result
  - `loadTest` (object, optional): Load test result
  - `security` (object, optional): Security check result
  - `pricing` (object, optional): Pricing detection result

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/export/pdf \
  -H "Content-Type: application/json" \
  -d '{
    "data": {
      "statusCheck": {
        "url": "https://api.example.com",
        "isWorking": true,
        "statusCode": 200,
        "responseTime": 234
      }
    }
  }' \
  --output report.pdf
```

**Response:**
- Content-Type: `application/pdf`
- Binary PDF file

---

## Export CSV

Generate a CSV report of test results.

**Endpoint:** `POST /api/export/csv`

**Request Body:**
```json
{
  "data": {
    "statusCheck": { /* status check result */ },
    "loadTest": { /* load test result */ }
  }
}
```

**Parameters:**
- `data` (object, required): Test results to include in the report
  - `statusCheck` (object, optional): Status check result
  - `loadTest` (object, optional): Load test result

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/export/csv \
  -H "Content-Type: application/json" \
  -d '{
    "data": {
      "statusCheck": {
        "url": "https://api.example.com",
        "isWorking": true,
        "statusCode": 200,
        "responseTime": 234
      }
    }
  }' \
  --output report.csv
```

**Response:**
- Content-Type: `text/csv`
- CSV formatted data

**CSV Format:**
```csv
timestamp,url,status,statusCode,responseTime,isWorking,errorRate,stabilityScore
2024-12-07T10:30:00.000Z,https://api.example.com,Status Check,200,234,true,N/A,N/A
```

---

## Error Responses

All endpoints may return error responses in the following format:

**400 Bad Request:**
```json
{
  "error": "URL is required"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Internal Server Error",
  "message": "Detailed error message"
}
```

---

## Rate Limiting

Currently, there are no rate limits on the backend API. However, you should be mindful of:
- The APIs you're testing may have their own rate limits
- High concurrency load tests may consume significant resources
- Database operations are optimized but not unlimited

---

## Best Practices

1. **Status Checks:**
   - Use appropriate HTTP methods
   - Include necessary headers for authenticated APIs
   - Handle timeouts (30s default)

2. **Load Tests:**
   - Start with low concurrency and increase gradually
   - Monitor your system resources
   - Be respectful of third-party APIs

3. **Batch Tests:**
   - Limit to 10-20 endpoints per request
   - Use for related endpoints only
   - Consider rate limits

4. **Exports:**
   - Generate reports after completing tests
   - Include relevant data only
   - Store reports for historical analysis

---

## Code Examples

### JavaScript/Node.js
```javascript
const axios = require('axios');

async function checkApi() {
  const response = await axios.post('http://localhost:5000/api/check-status', {
    url: 'https://jsonplaceholder.typicode.com/posts/1',
    method: 'GET'
  });
  console.log(response.data);
}
```

### Python
```python
import requests

response = requests.post('http://localhost:5000/api/check-status', json={
    'url': 'https://jsonplaceholder.typicode.com/posts/1',
    'method': 'GET'
})
print(response.json())
```

### cURL
```bash
curl -X POST http://localhost:5000/api/check-status \
  -H "Content-Type: application/json" \
  -d '{"url":"https://jsonplaceholder.typicode.com/posts/1","method":"GET"}'
```

---

**For more information, see the [README.md](README.md) and [FEATURES.md](FEATURES.md) files.**
