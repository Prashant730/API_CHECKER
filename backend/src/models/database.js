import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = process.env.DATABASE_PATH || path.join(__dirname, '../../api_checker.json');

let db = {
  apiTests: [],
  loadTests: []
};

/**
 * Initialize database
 */
export function initDatabase() {
  try {
    if (fs.existsSync(dbPath)) {
      const data = fs.readFileSync(dbPath, 'utf8');
      db = JSON.parse(data);
    } else {
      saveDatabase();
    }
    console.log('✅ Database initialized');
  } catch (error) {
    console.error('Database init error:', error.message);
    db = { apiTests: [], loadTests: [] };
    saveDatabase();
  }
}

/**
 * Save database to file
 */
function saveDatabase() {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
  } catch (error) {
    console.error('Database save error:', error.message);
  }
}

/**
 * Save API test result
 */
export function saveApiTest(data) {
  const record = {
    id: db.apiTests.length + 1,
    timestamp: data.timestamp,
    url: data.url,
    method: data.method || 'GET',
    status_code: data.statusCode,
    response_time: data.responseTime,
    is_success: data.isSuccess ? 1 : 0,
    error_message: data.errorMessage || null,
    test_type: data.testType || 'status_check',
    metadata: JSON.stringify(data.metadata || {})
  };
  
  db.apiTests.push(record);
  saveDatabase();
  return record;
}

/**
 * Save load test result
 */
export function saveLoadTest(data) {
  const record = {
    id: db.loadTests.length + 1,
    timestamp: data.timestamp,
    url: data.url,
    total_requests: data.totalRequests,
    concurrency: data.concurrency,
    success_count: data.successCount,
    failed_count: data.failedCount,
    avg_response_time: data.avgResponseTime,
    min_response_time: data.minResponseTime,
    max_response_time: data.maxResponseTime,
    requests_per_second: data.requestsPerSecond,
    error_rate: data.errorRate,
    stability_score: data.stabilityScore,
    metadata: JSON.stringify(data.metadata || {})
  };
  
  db.loadTests.push(record);
  saveDatabase();
  return record;
}

/**
 * Get test history
 */
export function getTestHistory(limit = 50) {
  return db.apiTests.slice(-limit).reverse();
}

/**
 * Get load test history
 */
export function getLoadTestHistory(limit = 50) {
  return db.loadTests.slice(-limit).reverse();
}

export default db;
