const problem = {
  "id": 426,
  "title": "Coin Change II",
  "slug": "coin-change-ii",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "dp"
  ],
  "statement": "You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the number of combinations that make up that amount. If that amount of money cannot be made up by any combination of the coins, return 0. You may assume that you have an infinite number of each kind of coin. The answer is guaranteed to fit into a signed 32-bit integer. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "amount = 5, coins = [1,2,5]",
      "output": "4"
    },
    {
      "input": "amount = 3, coins = [2]",
      "output": "0"
    },
    {
      "input": "amount = 10, coins = [10]",
      "output": "1"
    }
  ],
  "testcases": [
    {
      "input": "amount = 5, coins = [1,2,5]",
      "output": "4"
    },
    {
      "input": "amount = 3, coins = [2]",
      "output": "0"
    },
    {
      "input": "amount = 10, coins = [10]",
      "output": "1"
    }
  ]
};

export default problem;
