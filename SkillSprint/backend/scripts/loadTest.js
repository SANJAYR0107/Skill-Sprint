#!/usr/bin/env node
/**
 * Load Test: SkillSprint Submission Endpoint
 * 
 * Simulates concurrent submission requests to measure:
 *  - Throughput (requests/sec)
 *  - Latency (min, avg, max, p99)
 *  - Error rates
 *  - System stability under load
 * 
 * Usage: node loadTest.js [CONCURRENCY] [DURATION]
 * Example: node loadTest.js 50 30
 *   - 50 concurrent connections
 *   - 30 second test duration
 * 
 * Requirements:
 *  - Backend running on http://localhost:5000
 *  - autocannon package installed
 */

import autocannon from "autocannon";

const API_BASE_URL = process.env.API_URL || "http://localhost:5000";
const CONCURRENCY = parseInt(process.argv[2]) || 50;
const DURATION = parseInt(process.argv[3]) || 30;
const AUTH_TOKEN = process.env.AUTH_TOKEN || "test-token";

console.log("\n" + "=".repeat(70));
console.log("SkillSprint Load Test");
console.log("=".repeat(70));
console.log(`API Base URL: ${API_BASE_URL}`);
console.log(`Concurrency: ${CONCURRENCY} connections`);
console.log(`Duration: ${DURATION} seconds`);
console.log("Target: POST /api/submissions (mock)");
console.log("=".repeat(70) + "\n");

// Mock submission payload
const mockSubmission = JSON.stringify({
  problemId: "problem-001",
  code: `function fibonacci(n) { 
    if (n <= 1) return n; 
    return fibonacci(n - 1) + fibonacci(n - 2); 
  }`,
  language: "javascript",
  testCaseIds: ["tc-1", "tc-2", "tc-3"],
});

const test = autocannon(
  {
    url: `${API_BASE_URL}/api/submissions`,
    connections: CONCURRENCY,
    duration: DURATION,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${AUTH_TOKEN}`,
      "User-Agent": "autocannon-load-test",
    },
    body: mockSubmission,
    requests: [
      {
        path: "/api/submissions",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
        body: mockSubmission,
      },
    ],
  },
  (err, result) => {
    if (err) {
      console.error("Load test failed:", err.message);
      process.exit(1);
    }

    console.log("\n" + "=".repeat(70));
    console.log("Load Test Results");
    console.log("=".repeat(70));
    console.log(
      `Requests: ${result.requests.total} | ${result.requests.mean.toFixed(2)} req/s avg`
    );
    console.log(
      `Errors: ${result.errors} | Timeouts: ${result.timeouts} | Retries: ${result.retries}`
    );
    console.log(
      `Throughput: ${(result.throughput.total / 1024 / 1024).toFixed(2)} MB/s`
    );
    console.log(`Latency:`);
    console.log(`  Min: ${result.latency.min}ms`);
    console.log(`  Avg: ${result.latency.mean.toFixed(2)}ms`);
    console.log(`  Max: ${result.latency.max}ms`);
    console.log(`  P99: ${result.latency.p99}ms`);
    console.log("=".repeat(70) + "\n");

    // Exit with error if significant errors occurred
    const errorRate = (result.errors / result.requests.total) * 100;
    if (errorRate > 5) {
      console.warn(
        `⚠️  High error rate: ${errorRate.toFixed(2)}%. Check server logs.`
      );
      process.exit(1);
    }

    console.log("✅ Load test completed successfully");
  }
);

// Display real-time progress
autocannon.track(test, { renderProgressBar: true });
