import axios from 'axios';
import { performance } from 'perf_hooks';

/**
 * Check API status with detailed metrics
 */
export async function checkApiStatus(url, method = 'GET', headers = {}, body = null) {
  const startTime = performance.now();
  const result = {
    url,
    method,
    isWorking: false,
    statusCode: null,
    responseTime: 0,
    latency: {
      dns: 0,
      connection: 0,
      total: 0
    },
    responseBody: null,
    isSlow: false,
    error: null,
    headers: {},
    timestamp: new Date().toISOString()
  };

  try {
    const config = {
      method,
      url,
      headers: {
        'User-Agent': 'API-Checker-Tool/1.0',
        ...headers
      },
      timeout: 30000,
      validateStatus: () => true, // Accept all status codes
      maxRedirects: 5
    };

    if (body && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
      config.data = body;
    }

    const response = await axios(config);
    const endTime = performance.now();
    
    result.responseTime = Math.round(endTime - startTime);
    result.latency.total = result.responseTime;
    result.statusCode = response.status;
    result.isWorking = response.status >= 200 && response.status < 500;
    result.isSlow = result.responseTime > 500;
    result.headers = response.headers;

    // Capture response body (limit size)
    if (response.data) {
      const dataStr = typeof response.data === 'string' 
        ? response.data 
        : JSON.stringify(response.data);
      result.responseBody = dataStr.length > 5000 
        ? dataStr.substring(0, 5000) + '... [truncated]'
        : dataStr;
    }

  } catch (error) {
    const endTime = performance.now();
    result.responseTime = Math.round(endTime - startTime);
    result.error = error.message;
    result.isWorking = false;

    if (error.response) {
      result.statusCode = error.response.status;
      result.headers = error.response.headers;
    }
  }

  return result;
}

/**
 * Perform load testing with concurrency
 */
export async function performLoadTest(url, totalRequests = 100, concurrency = 10, method = 'GET') {
  const results = [];
  const startTime = performance.now();
  
  // Split requests into batches
  const batches = Math.ceil(totalRequests / concurrency);
  
  for (let batch = 0; batch < batches; batch++) {
    const batchSize = Math.min(concurrency, totalRequests - (batch * concurrency));
    const promises = [];
    
    for (let i = 0; i < batchSize; i++) {
      promises.push(
        checkApiStatus(url, method)
          .then(result => ({ success: true, responseTime: result.responseTime, statusCode: result.statusCode }))
          .catch(error => ({ success: false, error: error.message }))
      );
    }
    
    const batchResults = await Promise.all(promises);
    results.push(...batchResults);
  }
  
  const endTime = performance.now();
  const totalTime = (endTime - startTime) / 1000; // Convert to seconds
  
  // Calculate metrics
  const successResults = results.filter(r => r.success);
  const failedResults = results.filter(r => !r.success);
  const responseTimes = successResults.map(r => r.responseTime);
  
  const avgResponseTime = responseTimes.length > 0
    ? responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length
    : 0;
  
  const minResponseTime = responseTimes.length > 0 ? Math.min(...responseTimes) : 0;
  const maxResponseTime = responseTimes.length > 0 ? Math.max(...responseTimes) : 0;
  const requestsPerSecond = totalRequests / totalTime;
  const errorRate = (failedResults.length / totalRequests) * 100;
  
  // Calculate stability score (0-100)
  const stabilityScore = Math.max(0, 100 - errorRate - (avgResponseTime > 1000 ? 20 : 0));
  
  return {
    url,
    totalRequests,
    concurrency,
    successCount: successResults.length,
    failedCount: failedResults.length,
    avgResponseTime: Math.round(avgResponseTime),
    minResponseTime: Math.round(minResponseTime),
    maxResponseTime: Math.round(maxResponseTime),
    requestsPerSecond: Math.round(requestsPerSecond * 100) / 100,
    errorRate: Math.round(errorRate * 100) / 100,
    stabilityScore: Math.round(stabilityScore),
    totalTime: Math.round(totalTime * 100) / 100,
    timestamp: new Date().toISOString()
  };
}

/**
 * Detect if API is free, freemium, or paid
 */
export async function detectApiPricing(url) {
  const result = {
    classification: 'Unknown',
    confidence: 0,
    reasoning: [],
    indicators: {
      requiresAuth: false,
      hasRateLimit: false,
      authErrors: false,
      pricingKeywords: false
    }
  };

  try {
    // Test without authentication
    const response = await checkApiStatus(url);
    
    // Check for authentication errors
    if (response.statusCode === 401 || response.statusCode === 403) {
      result.indicators.requiresAuth = true;
      result.indicators.authErrors = true;
      result.reasoning.push('Returns 401/403 - requires authentication');
    }

    // Check rate limit headers
    const rateLimitHeaders = ['x-ratelimit-limit', 'x-rate-limit-limit', 'ratelimit-limit'];
    const hasRateLimit = rateLimitHeaders.some(header => 
      response.headers && response.headers[header]
    );
    
    if (hasRateLimit) {
      result.indicators.hasRateLimit = true;
      result.reasoning.push('Has rate limiting headers');
    }

    // Check response body for pricing keywords
    if (response.responseBody) {
      const pricingKeywords = ['pricing', 'billing', 'subscription', 'payment', 'credits', 'upgrade', 'premium'];
      const bodyLower = response.responseBody.toLowerCase();
      const foundKeywords = pricingKeywords.filter(kw => bodyLower.includes(kw));
      
      if (foundKeywords.length > 0) {
        result.indicators.pricingKeywords = true;
        result.reasoning.push(`Found pricing keywords: ${foundKeywords.join(', ')}`);
      }
    }

    // Classification logic
    if (result.indicators.authErrors && result.indicators.pricingKeywords) {
      result.classification = 'Paid';
      result.confidence = 80;
      result.reasoning.push('Likely paid - requires auth and mentions pricing');
    } else if (result.indicators.hasRateLimit && result.indicators.requiresAuth) {
      result.classification = 'Freemium';
      result.confidence = 70;
      result.reasoning.push('Likely freemium - has rate limits and auth');
    } else if (result.indicators.hasRateLimit && !result.indicators.requiresAuth) {
      result.classification = 'Free';
      result.confidence = 60;
      result.reasoning.push('Likely free - has rate limits but no auth required');
    } else if (!result.indicators.requiresAuth && response.statusCode === 200) {
      result.classification = 'Free';
      result.confidence = 75;
      result.reasoning.push('Likely free - no authentication required');
    } else {
      result.classification = 'Unknown';
      result.confidence = 30;
      result.reasoning.push('Insufficient data to determine pricing model');
    }

  } catch (error) {
    result.reasoning.push(`Error during detection: ${error.message}`);
  }

  return result;
}

/**
 * Detect rate limiting information
 */
export function detectRateLimit(headers) {
  const rateLimit = {
    detected: false,
    limit: null,
    remaining: null,
    reset: null,
    resetTime: null
  };

  if (!headers) return rateLimit;

  // Check various rate limit header formats
  const limitHeaders = ['x-ratelimit-limit', 'x-rate-limit-limit', 'ratelimit-limit'];
  const remainingHeaders = ['x-ratelimit-remaining', 'x-rate-limit-remaining', 'ratelimit-remaining'];
  const resetHeaders = ['x-ratelimit-reset', 'x-rate-limit-reset', 'ratelimit-reset'];

  for (const header of limitHeaders) {
    if (headers[header]) {
      rateLimit.limit = parseInt(headers[header]);
      rateLimit.detected = true;
    }
  }

  for (const header of remainingHeaders) {
    if (headers[header]) {
      rateLimit.remaining = parseInt(headers[header]);
      rateLimit.detected = true;
    }
  }

  for (const header of resetHeaders) {
    if (headers[header]) {
      rateLimit.reset = parseInt(headers[header]);
      rateLimit.resetTime = new Date(rateLimit.reset * 1000).toISOString();
      rateLimit.detected = true;
    }
  }

  return rateLimit;
}

/**
 * Perform security check
 */
export async function performSecurityCheck(url) {
  const security = {
    score: 100,
    isHttps: false,
    hasCors: false,
    requiresAuth: false,
    serverExposed: false,
    issues: [],
    headers: {}
  };

  try {
    const response = await checkApiStatus(url);
    security.headers = response.headers;

    // Check HTTPS
    security.isHttps = url.startsWith('https://');
    if (!security.isHttps) {
      security.score -= 30;
      security.issues.push('Not using HTTPS - insecure connection');
    }

    // Check CORS headers
    if (response.headers['access-control-allow-origin']) {
      security.hasCors = true;
    }

    // Check authentication
    if (response.statusCode === 401 || response.statusCode === 403) {
      security.requiresAuth = true;
    }

    // Check server header exposure
    if (response.headers['server']) {
      security.serverExposed = true;
      security.score -= 10;
      security.issues.push(`Server header exposed: ${response.headers['server']}`);
    }

    // Check security headers
    const securityHeaders = [
      'strict-transport-security',
      'x-content-type-options',
      'x-frame-options',
      'x-xss-protection'
    ];

    securityHeaders.forEach(header => {
      if (!response.headers[header]) {
        security.score -= 5;
        security.issues.push(`Missing security header: ${header}`);
      }
    });

    // Rating
    if (security.score >= 80) security.rating = 'Good';
    else if (security.score >= 60) security.rating = 'Fair';
    else security.rating = 'Poor';

  } catch (error) {
    security.issues.push(`Security check error: ${error.message}`);
    security.score = 0;
    security.rating = 'Unknown';
  }

  return security;
}

/**
 * Validate response format
 */
export function validateResponse(responseBody, headers) {
  const validation = {
    isValid: false,
    format: 'unknown',
    errors: [],
    parsed: null
  };

  if (!responseBody) {
    validation.errors.push('Empty response body');
    return validation;
  }

  const contentType = headers['content-type'] || '';

  // JSON validation
  if (contentType.includes('application/json') || contentType.includes('text/json')) {
    validation.format = 'json';
    try {
      validation.parsed = typeof responseBody === 'string' 
        ? JSON.parse(responseBody) 
        : responseBody;
      validation.isValid = true;
    } catch (error) {
      validation.errors.push(`Invalid JSON: ${error.message}`);
    }
  }
  // XML validation
  else if (contentType.includes('application/xml') || contentType.includes('text/xml')) {
    validation.format = 'xml';
    validation.isValid = responseBody.includes('<?xml') || responseBody.includes('<');
    if (!validation.isValid) {
      validation.errors.push('Invalid XML structure');
    }
  }
  // Plain text
  else if (contentType.includes('text/plain')) {
    validation.format = 'text';
    validation.isValid = true;
    validation.parsed = responseBody;
  }
  // HTML
  else if (contentType.includes('text/html')) {
    validation.format = 'html';
    validation.isValid = true;
  }
  else {
    validation.format = 'unknown';
    validation.errors.push(`Unknown content type: ${contentType}`);
  }

  return validation;
}

/**
 * AI-like reasoning for API analysis
 */
export function analyzeApiPerformance(checkResult, loadTestResult = null) {
  const insights = [];

  // Response time analysis
  if (checkResult.responseTime > 2000) {
    insights.push({
      type: 'warning',
      category: 'performance',
      message: 'API is very slow (>2s). Possible causes: server overload, network latency, inefficient queries, or geographical distance.',
      recommendation: 'Consider using a CDN, optimizing database queries, or choosing a closer server region.'
    });
  } else if (checkResult.responseTime > 500) {
    insights.push({
      type: 'info',
      category: 'performance',
      message: 'API response time is moderate (>500ms). This may impact user experience.',
      recommendation: 'Monitor performance trends and consider optimization if this persists.'
    });
  } else {
    insights.push({
      type: 'success',
      category: 'performance',
      message: 'API has good response time (<500ms).',
      recommendation: 'Performance is acceptable for most use cases.'
    });
  }

  // Status code analysis
  if (checkResult.statusCode >= 500) {
    insights.push({
      type: 'error',
      category: 'availability',
      message: 'Server error detected (5xx). The API backend is experiencing issues.',
      recommendation: 'Contact API provider or check their status page. Not suitable for production use currently.'
    });
  } else if (checkResult.statusCode >= 400 && checkResult.statusCode < 500) {
    insights.push({
      type: 'warning',
      category: 'request',
      message: 'Client error (4xx). Your request may be malformed or unauthorized.',
      recommendation: 'Check API documentation for correct request format, authentication, and required parameters.'
    });
  } else if (checkResult.statusCode >= 200 && checkResult.statusCode < 300) {
    insights.push({
      type: 'success',
      category: 'availability',
      message: 'API is responding successfully.',
      recommendation: 'API is operational and ready for use.'
    });
  }

  // Load test analysis
  if (loadTestResult) {
    if (loadTestResult.errorRate > 10) {
      insights.push({
        type: 'error',
        category: 'reliability',
        message: `High error rate (${loadTestResult.errorRate}%) under load. API is unstable.`,
        recommendation: 'Not recommended for production. API cannot handle concurrent requests reliably.'
      });
    } else if (loadTestResult.errorRate > 5) {
      insights.push({
        type: 'warning',
        category: 'reliability',
        message: `Moderate error rate (${loadTestResult.errorRate}%) under load.`,
        recommendation: 'Use with caution. Implement retry logic and error handling.'
      });
    }

    if (loadTestResult.stabilityScore < 50) {
      insights.push({
        type: 'error',
        category: 'stability',
        message: 'Low stability score. API struggles under concurrent load.',
        recommendation: 'Not suitable for high-traffic production environments.'
      });
    } else if (loadTestResult.stabilityScore >= 80) {
      insights.push({
        type: 'success',
        category: 'stability',
        message: 'High stability score. API handles concurrent requests well.',
        recommendation: 'Suitable for production use with proper monitoring.'
      });
    }
  }

  // Production readiness assessment
  const productionReady = 
    checkResult.statusCode >= 200 && 
    checkResult.statusCode < 300 && 
    checkResult.responseTime < 2000 &&
    (!loadTestResult || (loadTestResult.errorRate < 5 && loadTestResult.stabilityScore >= 70));

  insights.push({
    type: productionReady ? 'success' : 'warning',
    category: 'production-readiness',
    message: productionReady 
      ? 'API appears suitable for production use.'
      : 'API may not be ready for production use.',
    recommendation: productionReady
      ? 'Implement monitoring, rate limiting, and error handling in your application.'
      : 'Address performance and reliability issues before deploying to production.'
  });

  return insights;
}
