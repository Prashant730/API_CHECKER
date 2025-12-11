import express from 'express';
import {
  checkApiStatus,
  performLoadTest,
  detectApiPricing,
  detectRateLimit,
  performSecurityCheck,
  validateResponse,
  analyzeApiPerformance
} from '../services/apiChecker.js';
import {
  saveApiTest,
  saveLoadTest,
  getTestHistory,
  getLoadTestHistory
} from '../models/database.js';
import { generatePdfReport, generateCsvReport } from '../utils/reportGenerator.js';

const router = express.Router();

/**
 * POST /api/check-status
 * Check API status with detailed metrics
 */
router.post('/check-status', async (req, res) => {
  try {
    const { url, method = 'GET', headers = {}, body = null } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    const result = await checkApiStatus(url, method, headers, body);
    const rateLimit = detectRateLimit(result.headers);
    const validation = validateResponse(result.responseBody, result.headers);
    const insights = analyzeApiPerformance(result);

    // Save to database
    saveApiTest({
      timestamp: result.timestamp,
      url: result.url,
      method: result.method,
      statusCode: result.statusCode,
      responseTime: result.responseTime,
      isSuccess: result.isWorking,
      errorMessage: result.error,
      testType: 'status_check',
      metadata: { rateLimit, validation }
    });

    res.json({
      ...result,
      rateLimit,
      validation,
      insights
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/load-test
 * Perform load testing
 */
router.post('/load-test', async (req, res) => {
  try {
    const { url, totalRequests = 100, concurrency = 10, method = 'GET' } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    const result = await performLoadTest(url, totalRequests, concurrency, method);
    const insights = analyzeApiPerformance({ responseTime: result.avgResponseTime, statusCode: 200 }, result);

    // Save to database
    saveLoadTest({
      timestamp: result.timestamp,
      url: result.url,
      totalRequests: result.totalRequests,
      concurrency: result.concurrency,
      successCount: result.successCount,
      failedCount: result.failedCount,
      avgResponseTime: result.avgResponseTime,
      minResponseTime: result.minResponseTime,
      maxResponseTime: result.maxResponseTime,
      requestsPerSecond: result.requestsPerSecond,
      errorRate: result.errorRate,
      stabilityScore: result.stabilityScore,
      metadata: {}
    });

    res.json({
      ...result,
      insights
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/detect-pricing
 * Detect if API is free, freemium, or paid
 */
router.post('/detect-pricing', async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    const result = await detectApiPricing(url);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/security-check
 * Perform security analysis
 */
router.post('/security-check', async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    const result = await performSecurityCheck(url);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/batch-test
 * Test multiple endpoints
 */
router.post('/batch-test', async (req, res) => {
  try {
    const { endpoints } = req.body;

    if (!endpoints || !Array.isArray(endpoints)) {
      return res.status(400).json({ error: 'Endpoints array is required' });
    }

    const results = await Promise.all(
      endpoints.map(async (endpoint) => {
        try {
          const status = await checkApiStatus(endpoint);
          const rateLimit = detectRateLimit(status.headers);
          return {
            endpoint,
            status: status.statusCode,
            responseTime: status.responseTime,
            isWorking: status.isWorking,
            isSlow: status.isSlow,
            rateLimit,
            error: status.error
          };
        } catch (error) {
          return {
            endpoint,
            error: error.message,
            isWorking: false
          };
        }
      })
    );

    res.json({ results });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/history
 * Get test history
 */
router.get('/history', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const apiTests = getTestHistory(limit);
    const loadTests = getLoadTestHistory(limit);

    res.json({
      apiTests: apiTests.map(test => ({
        ...test,
        metadata: JSON.parse(test.metadata || '{}')
      })),
      loadTests: loadTests.map(test => ({
        ...test,
        metadata: JSON.parse(test.metadata || '{}')
      }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/export/pdf
 * Generate PDF report
 */
router.post('/export/pdf', async (req, res) => {
  try {
    const { data } = req.body;
    const pdfBuffer = await generatePdfReport(data);
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=api-report.pdf');
    res.send(pdfBuffer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/export/csv
 * Generate CSV report
 */
router.post('/export/csv', async (req, res) => {
  try {
    const { data } = req.body;
    const csv = generateCsvReport(data);
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=api-report.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
