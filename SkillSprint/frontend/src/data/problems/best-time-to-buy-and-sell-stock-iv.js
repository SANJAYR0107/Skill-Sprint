const problem = {
  "id": 180,
  "title": "Best Time to Buy and Sell Stock IV",
  "slug": "best-time-to-buy-and-sell-stock-iv",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "dp"
  ],
  "statement": "You are given an integer array prices where prices[i] is the price of a given stock on the ith day, and an integer k. Find the maximum profit you can achieve. You may complete at most k transactions: i.e. you may buy at most k times and sell at most k times. Note: You may not engage in multiple transactions simultaneously (i.e., you must sell the stock before you buy again). Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "k = 2, prices = [2,4,1]",
      "output": "2"
    },
    {
      "input": "k = 2, prices = [3,2,6,5,0,3]",
      "output": "7"
    }
  ],
  "testcases": [
    {
      "input": "k = 2, prices = [2,4,1]",
      "output": "2"
    },
    {
      "input": "k = 2, prices = [3,2,6,5,0,3]",
      "output": "7"
    }
  ]
};

export default problem;
