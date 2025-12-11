# 🧪 Testing Guide - API Checker Tool

## Quick Test URLs

Here are real, working API endpoints you can use to test all features:

### ✅ Working APIs (200 OK)
```
https://jsonplaceholder.typicode.com/posts/1
https://api.github.com/users/github
https://httpbin.org/get
https://api.coindesk.com/v1/bpi/currentprice.json
https://dog.ceo/api/breeds/image/random
https://api.agify.io?name=michael
https://api.nationalize.io?name=michael
```

### ⚠️ Slow APIs (>500ms)
```
https://httpbin.org/delay/2
https://httpbin.org/delay/3
```

### ❌ Error APIs
```
https://httpbin.org/status/404
https://httpbin.org/status/500
https://httpbin.org/status/401
```

### 🔒 Authentication Required
```
https://api.github.com/user
https://api.twitter.com/2/tweets
```

### 🔄 Rate Limited APIs
```
https://api.github.com/rate_limit
https://api.github.com/users/github
```

## Feature Testing Scenarios

### 1. Status Check Testing

#### Test Case 1: Successful API
**URL:** `https://jsonplaceholder.typicode.com/posts/1`
**Method:** GET
**Expected Results:**
- ✅ Status: Working
- ✅ Status Code: 200
- ✅ Response Time: < 500ms
- ✅ Response Body: JSON with post data
- ✅ Validation: Valid JSON

#### Test Case 2: Slow API
**URL:** `https://httpbin.org/delay/2`
**Method:** GET
**Expected Results:**
- ⚠️ Status: Working but slow
- ⚠️ Response Time: > 2000ms
- ⚠️ Slow API warning displayed

#### Test Case 3: 404 Error
**URL:** `https://httpbin.org/status/404`
**Method:** GET
**Expected Results:**
- ❌ Status Code: 404
- ❌ Error message displayed

#### Test Case 4: POST Request
**URL:** `https://jsonplaceholder.typicode.com/posts`
**Method:** POST
**Body:**
```json
{
  "title": "Test Post",
  "body": "This is a test",
  "userId": 1
}
```
**Expected Results:**
- ✅ Status Code: 201
- ✅ Response contains created post

---

### 2. Load Testing Scenarios

#### Scenario 1: Light Load Test
**Configuration:**
- URL: `https://jsonplaceholder.typicode.com/posts/1`
- Total Requests: 50
- Concurrency: 5

**Expected Results:**
- Success Rate: > 95%
- Avg Response Time: < 500ms
- Error Rate: < 5%
- Stability Score: > 80

#### Scenario 2: Medium Load Test
**Configuration:**
- URL: `https://httpbin.org/get`
- Total Requests: 100
- Concurrency: 10

**Expected Results:**
- Success Rate: > 90%
- Avg Response Time: < 1000ms
- RPS: > 10
- Stability Score: > 70

#### Scenario 3: Heavy Load Test
**Configuration:**
- URL: `https://api.coindesk.com/v1/bpi/currentprice.json`
- Total Requests: 200
- Concurrency: 20

**Expected Results:**
- Monitor error rate
- Check if API handles load
- Stability score may vary

#### Scenario 4: Stress Test
**Configuration:**
- URL: `https://httpbin.org/delay/1`
- Total Requests: 500
- Concurrency: 50

**Expected Results:**
- High response times expected
- May see some failures
- Tests API under extreme load

---

### 3. Pricing Detection Testing

#### Test Case 1: Free API
**URL:** `https://dog.ceo/api/breeds/image/random`
**Expected Results:**
- Classification: Free
- Confidence: 60-80%
- Reasoning: No authentication required

#### Test Case 2: Requires Authentication
**URL:** `https://api.github.com/user`
**Expected Results:**
- Classification: Freemium or Paid
- Confidence: 70-80%
- Reasoning: Returns 401, requires auth

#### Test Case 3: Rate Limited
**URL:** `https://api.github.com/users/github`
**Expected Results:**
- Classification: Freemium
- Confidence: 60-70%
- Reasoning: Has rate limits

---

### 4. Security Check Testing

#### Test Case 1: HTTPS API
**URL:** `https://jsonplaceholder.typicode.com/posts/1`
**Expected Results:**
- ✅ HTTPS: Yes
- ✅ Security Score: 60-80
- ⚠️ May have missing security headers

#### Test Case 2: HTTP API (Insecure)
**URL:** `http://httpbin.org/get`
**Expected Results:**
- ❌ HTTPS: No
- ❌ Security Score: < 70
- ❌ Security warning displayed

#### Test Case 3: GitHub API (Good Security)
**URL:** `https://api.github.com/users/github`
**Expected Results:**
- ✅ HTTPS: Yes
- ✅ Security Score: 70-90
- ✅ Good security headers

---

### 5. Batch Testing Scenarios

#### Scenario 1: Multiple Working APIs
**Endpoints:**
```
https://jsonplaceholder.typicode.com/posts/1
https://jsonplaceholder.typicode.com/users/1
https://jsonplaceholder.typicode.com/comments/1
https://jsonplaceholder.typicode.com/albums/1
```
**Expected Results:**
- All endpoints: Working
- All status codes: 200
- Comparison table shows metrics

#### Scenario 2: Mixed Results
**Endpoints:**
```
https://httpbin.org/get
https://httpbin.org/status/404
https://httpbin.org/status/500
https://httpbin.org/delay/2
```
**Expected Results:**
- Mixed success/failure
- Different status codes
- Slow API detected

#### Scenario 3: Different APIs
**Endpoints:**
```
https://api.github.com/users/github
https://api.coindesk.com/v1/bpi/currentprice.json
https://dog.ceo/api/breeds/image/random
https://api.agify.io?name=michael
```
**Expected Results:**
- All working
- Different response times
- Rate limits on some

---

### 6. Response Validation Testing

#### Test Case 1: Valid JSON
**URL:** `https://jsonplaceholder.typicode.com/posts/1`
**Expected Results:**
- Format: JSON
- Valid: Yes
- Pretty-printed output

#### Test Case 2: Plain Text
**URL:** `https://httpbin.org/robots.txt`
**Expected Results:**
- Format: Text
- Valid: Yes

#### Test Case 3: HTML Response
**URL:** `https://httpbin.org/html`
**Expected Results:**
- Format: HTML
- Valid: Yes

---

### 7. Rate Limit Detection Testing

#### Test Case 1: GitHub API
**URL:** `https://api.github.com/users/github`
**Expected Results:**
- Rate Limit Detected: Yes
- Limit: 60 (for unauthenticated)
- Remaining: Shows count
- Reset time: Displayed

#### Test Case 2: No Rate Limit
**URL:** `https://httpbin.org/get`
**Expected Results:**
- Rate Limit Detected: No
- No rate limit headers

---

### 8. History & Export Testing

#### Test Case 1: View History
**Steps:**
1. Run several status checks
2. Run a load test
3. Go to History tab
4. Toggle between API Tests and Load Tests

**Expected Results:**
- All tests displayed
- Correct timestamps
- Accurate metrics

#### Test Case 2: Export PDF
**Steps:**
1. Run tests
2. Go to History tab
3. Click "Export PDF"

**Expected Results:**
- PDF downloads
- Contains test data
- Professional formatting

#### Test Case 3: Export CSV
**Steps:**
1. Run tests
2. Go to History tab
3. Click "Export CSV"

**Expected Results:**
- CSV downloads
- Spreadsheet-compatible
- All data included

---

## AI Insights Testing

### Performance Insights

#### Fast API (< 500ms)
**URL:** `https://jsonplaceholder.typicode.com/posts/1`
**Expected Insight:**
- Type: Success (Green)
- Message: "API has good response time"
- Recommendation: "Performance is acceptable"

#### Slow API (> 500ms)
**URL:** `https://httpbin.org/delay/2`
**Expected Insight:**
- Type: Warning (Yellow)
- Message: "API is very slow"
- Recommendation: "Consider optimization"

#### Error API
**URL:** `https://httpbin.org/status/500`
**Expected Insight:**
- Type: Error (Red)
- Message: "Server error detected"
- Recommendation: "Not suitable for production"

### Load Test Insights

#### Good Performance
**Config:** 100 requests, 10 concurrency, < 5% error rate
**Expected Insight:**
- Type: Success
- Message: "High stability score"
- Recommendation: "Suitable for production"

#### Poor Performance
**Config:** 100 requests, 50 concurrency, > 10% error rate
**Expected Insight:**
- Type: Error
- Message: "High error rate under load"
- Recommendation: "Not recommended for production"

---

## Complete Testing Workflow

### Full Feature Test (30 minutes)

1. **Status Check (5 min)**
   - Test 3 different APIs
   - Try different HTTP methods
   - Check response validation

2. **Load Test (10 min)**
   - Run light load test
   - Run medium load test
   - Compare results

3. **Pricing Detection (5 min)**
   - Test free API
   - Test authenticated API
   - Review reasoning

4. **Security Check (5 min)**
   - Test HTTPS API
   - Test HTTP API
   - Review security scores

5. **Batch Test (3 min)**
   - Test 4-5 endpoints
   - Review comparison table
   - Check summary stats

6. **History & Export (2 min)**
   - View test history
   - Export PDF report
   - Export CSV data

---

## Performance Benchmarks

### Expected Performance

**Status Check:**
- Response time: < 100ms (local processing)
- Total time: Depends on API

**Load Test:**
- 100 requests, 10 concurrency: ~10-30 seconds
- 500 requests, 25 concurrency: ~30-60 seconds
- 1000 requests, 50 concurrency: ~60-120 seconds

**Batch Test:**
- 5 endpoints: ~5-10 seconds
- 10 endpoints: ~10-20 seconds

**Database Operations:**
- Save test: < 10ms
- Query history: < 50ms

---

## Troubleshooting Tests

### Test Fails to Run

**Check:**
1. Backend server is running
2. Frontend can connect to backend
3. URL is valid and accessible
4. Internet connection is working

### Slow Test Execution

**Possible Causes:**
1. API is actually slow
2. Network latency
3. High concurrency setting
4. Server overload

### Incorrect Results

**Verify:**
1. API endpoint is correct
2. HTTP method is appropriate
3. Required headers are included
4. API is actually working

---

## Advanced Testing

### Custom Headers Test

**URL:** `https://httpbin.org/headers`
**Headers:**
```json
{
  "Authorization": "Bearer test-token",
  "Custom-Header": "test-value"
}
```
**Expected:** Headers echoed in response

### POST with Body Test

**URL:** `https://httpbin.org/post`
**Method:** POST
**Body:**
```json
{
  "test": "data",
  "number": 123
}
```
**Expected:** Body echoed in response

### Rate Limit Test

**URL:** `https://api.github.com/users/github`
**Steps:**
1. Run status check multiple times
2. Watch rate limit decrease
3. Eventually hit limit (429 status)

---

## Test Checklist

- [ ] Status check with working API
- [ ] Status check with error API
- [ ] Status check with slow API
- [ ] Load test with light load
- [ ] Load test with heavy load
- [ ] Pricing detection on free API
- [ ] Pricing detection on paid API
- [ ] Security check on HTTPS API
- [ ] Security check on HTTP API
- [ ] Batch test with multiple endpoints
- [ ] View API test history
- [ ] View load test history
- [ ] Export PDF report
- [ ] Export CSV report
- [ ] Verify AI insights appear
- [ ] Check rate limit detection
- [ ] Validate response formats
- [ ] Test all HTTP methods

---

**All tests should pass! If any fail, check the troubleshooting section.** ✅
