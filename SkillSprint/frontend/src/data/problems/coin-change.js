const problem = {
  "id": 272,
  "title": "Coin Change",
  "slug": "coin-change",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "dp",
    "bfs"
  ],
  "statement": "You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1. You may assume that you have an infinite number of each kind of coin. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "coins = [1,2,5], amount = 11",
      "output": "3"
    },
    {
      "input": "coins = [2], amount = 3",
      "output": "-1"
    },
    {
      "input": "coins = [1], amount = 0",
      "output": "0"
    }
  ],
  "testcases": [
    {
      "input": "coins = [1,2,5], amount = 11",
      "output": "3"
    },
    {
      "input": "coins = [2], amount = 3",
      "output": "-1"
    },
    {
      "input": "coins = [1], amount = 0",
      "output": "0"
    }
  ]
};

export default problem;
