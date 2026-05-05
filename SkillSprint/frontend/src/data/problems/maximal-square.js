const problem = {
  "id": 213,
  "title": "Maximal Square",
  "slug": "maximal-square",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "dp"
  ],
  "statement": "Given an m x n binary matrix filled with 0's and 1's, find the largest square containing only 1's and return its area. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "matrix = [[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]",
      "output": "4"
    },
    {
      "input": "matrix = [[\"0\",\"1\"],[\"1\",\"0\"]]",
      "output": "1"
    },
    {
      "input": "matrix = [[\"0\"]]",
      "output": "0"
    }
  ],
  "testcases": [
    {
      "input": "matrix = [[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]",
      "output": "4"
    },
    {
      "input": "matrix = [[\"0\",\"1\"],[\"1\",\"0\"]]",
      "output": "1"
    },
    {
      "input": "matrix = [[\"0\"]]",
      "output": "0"
    }
  ]
};

export default problem;
