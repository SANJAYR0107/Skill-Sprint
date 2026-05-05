const problem = {
  "id": 445,
  "title": "01 Matrix",
  "slug": "01-matrix",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "dp",
    "bfs"
  ],
  "statement": "Given an m x n binary matrix mat, return the distance of the nearest 0 for each cell. The distance between two cells sharing a common edge is 1. Example 1: Example 2: Constraints: Note: This question is the same as 1765: https://leetcode.com/problems/map-of-highest-peak/",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "mat = [[0,0,0],[0,1,0],[0,0,0]]",
      "output": "[[0,0,0],[0,1,0],[0,0,0]]"
    },
    {
      "input": "mat = [[0,0,0],[0,1,0],[1,1,1]]",
      "output": "[[0,0,0],[0,1,0],[1,2,1]]"
    }
  ],
  "testcases": [
    {
      "input": "mat = [[0,0,0],[0,1,0],[0,0,0]]",
      "output": "[[0,0,0],[0,1,0],[0,0,0]]"
    },
    {
      "input": "mat = [[0,0,0],[0,1,0],[1,1,1]]",
      "output": "[[0,0,0],[0,1,0],[1,2,1]]"
    }
  ]
};

export default problem;
