const problem = {
  "id": 277,
  "title": "Longest Increasing Path in a Matrix",
  "slug": "longest-increasing-path-in-a-matrix",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "dp",
    "dfs",
    "bfs",
    "graphs"
  ],
  "statement": "Given an m x n integers matrix, return the length of the longest increasing path in matrix. From each cell, you can either move in four directions: left, right, up, or down. You may not move diagonally or move outside the boundary (i.e., wrap-around is not allowed). Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "matrix = [[9,9,4],[6,6,8],[2,1,1]]",
      "output": "4"
    },
    {
      "input": "matrix = [[3,4,5],[3,2,6],[2,2,1]]",
      "output": "4"
    },
    {
      "input": "matrix = [[1]]",
      "output": "1"
    }
  ],
  "testcases": [
    {
      "input": "matrix = [[9,9,4],[6,6,8],[2,1,1]]",
      "output": "4"
    },
    {
      "input": "matrix = [[3,4,5],[3,2,6],[2,2,1]]",
      "output": "4"
    },
    {
      "input": "matrix = [[1]]",
      "output": "1"
    }
  ]
};

export default problem;
