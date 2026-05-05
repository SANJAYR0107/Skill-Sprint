const problem = {
  "id": 73,
  "title": "Set Matrix Zeroes",
  "slug": "set-matrix-zeroes",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "hash"
  ],
  "statement": "Given an m x n integer matrix matrix, if an element is 0, set its entire row and column to 0's. You must do it in place. Example 1: Example 2: Constraints: Follow up:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
      "output": "[[1,0,1],[0,0,0],[1,0,1]]"
    },
    {
      "input": "matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]",
      "output": "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]"
    }
  ],
  "testcases": [
    {
      "input": "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
      "output": "[[1,0,1],[0,0,0],[1,0,1]]"
    },
    {
      "input": "matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]",
      "output": "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]"
    }
  ]
};

export default problem;
