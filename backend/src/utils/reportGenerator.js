import PDFDocument from 'pdfkit';
import { Parser } from 'json2csv';

/**
 * Generate PDF report
 */
export async function generatePdfReport(data) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      const chunks = [];

      doc.on('data', chunk => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      // Title
      doc.fontSize(20).text('API Checker Report', { align: 'center' });
      doc.moveDown();
      doc.fontSize(10).text(`Generated: ${new Date().toISOString()}`, { align: 'center' });
      doc.moveDown(2);

      // API Status Check
      if (data.statusCheck) {
        doc.fontSize(16).text('API Status Check', { underline: true });
        doc.moveDown();
        doc.fontSize(12);
        doc.text(`URL: ${data.statusCheck.url}`);
        doc.text(`Status: ${data.statusCheck.isWorking ? 'Working ✓' : 'Down ✗'}`);
        doc.text(`Status Code: ${data.statusCheck.statusCode || 'N/A'}`);
        doc.text(`Response Time: ${data.statusCheck.responseTime}ms`);
        doc.text(`Slow API: ${data.statusCheck.isSlow ? 'Yes' : 'No'}`);
        doc.moveDown(2);
      }

      // Load Test Results
      if (data.loadTest) {
        doc.fontSize(16).text('Load Test Results', { underline: true });
        doc.moveDown();
        doc.fontSize(12);
        doc.text(`Total Requests: ${data.loadTest.totalRequests}`);
        doc.text(`Concurrency: ${data.loadTest.concurrency}`);
        doc.text(`Success: ${data.loadTest.successCount}`);
        doc.text(`Failed: ${data.loadTest.failedCount}`);
        doc.text(`Avg Response Time: ${data.loadTest.avgResponseTime}ms`);
        doc.text(`Min Response Time: ${data.loadTest.minResponseTime}ms`);
        doc.text(`Max Response Time: ${data.loadTest.maxResponseTime}ms`);
        doc.text(`Requests/Second: ${data.loadTest.requestsPerSecond}`);
        doc.text(`Error Rate: ${data.loadTest.errorRate}%`);
        doc.text(`Stability Score: ${data.loadTest.stabilityScore}/100`);
        doc.moveDown(2);
      }

      // Security Check
      if (data.security) {
        doc.fontSize(16).text('Security Analysis', { underline: true });
        doc.moveDown();
        doc.fontSize(12);
        doc.text(`Security Score: ${data.security.score}/100`);
        doc.text(`Rating: ${data.security.rating}`);
        doc.text(`HTTPS: ${data.security.isHttps ? 'Yes ✓' : 'No ✗'}`);
        doc.text(`CORS Enabled: ${data.security.hasCors ? 'Yes' : 'No'}`);
        doc.text(`Requires Auth: ${data.security.requiresAuth ? 'Yes' : 'No'}`);
        
        if (data.security.issues.length > 0) {
          doc.moveDown();
          doc.text('Security Issues:');
          data.security.issues.forEach(issue => {
            doc.text(`  • ${issue}`);
          });
        }
        doc.moveDown(2);
      }

      // Pricing Detection
      if (data.pricing) {
        doc.fontSize(16).text('Pricing Detection', { underline: true });
        doc.moveDown();
        doc.fontSize(12);
        doc.text(`Classification: ${data.pricing.classification}`);
        doc.text(`Confidence: ${data.pricing.confidence}%`);
        doc.moveDown();
        doc.text('Reasoning:');
        data.pricing.reasoning.forEach(reason => {
          doc.text(`  • ${reason}`);
        });
      }

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * Generate CSV report
 */
export function generateCsvReport(data) {
  const fields = [
    'timestamp',
    'url',
    'status',
    'statusCode',
    'responseTime',
    'isWorking',
    'errorRate',
    'stabilityScore'
  ];

  const records = [];

  if (data.statusCheck) {
    records.push({
      timestamp: data.statusCheck.timestamp,
      url: data.statusCheck.url,
      status: 'Status Check',
      statusCode: data.statusCheck.statusCode,
      responseTime: data.statusCheck.responseTime,
      isWorking: data.statusCheck.isWorking,
      errorRate: 'N/A',
      stabilityScore: 'N/A'
    });
  }

  if (data.loadTest) {
    records.push({
      timestamp: data.loadTest.timestamp,
      url: data.loadTest.url,
      status: 'Load Test',
      statusCode: 'N/A',
      responseTime: data.loadTest.avgResponseTime,
      isWorking: data.loadTest.errorRate < 10,
      errorRate: data.loadTest.errorRate,
      stabilityScore: data.loadTest.stabilityScore
    });
  }

  const parser = new Parser({ fields });
  return parser.parse(records);
}
