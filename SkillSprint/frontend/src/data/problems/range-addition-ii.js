const problem = {
  "id": 484,
  "title": "Range Addition II",
  "slug": "range-addition-ii",
  "difficulty": "Easy",
  "topics": [
    "arrays",
    "math"
  ],
  "statement": "You are given an m x n matrix M initialized with all 0's and an array of operations ops, where ops[i] = [ai, bi] means M[x][y] should be incremented by one for all 0 <= x < ai and 0 <= y < bi. Count and return the number of maximum integers in the matrix after performing all the operations. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "m = 3, n = 3, ops = [[2,2],[3,3]]",
      "output": "4"
    },
    {
      "input": "m = 3, n = 3, ops = [[2,2],[3,3],[3,3],[3,3],[2,2],[3,3],[3,3],[3,3],[2,2],[3,3],[3,3],[3,3]]",
      "output": "4"
    },
    {
      "input": "m = 3, n = 3, ops = []",
      "output": "9"
    }
  ],
  "testcases": [
    {
      "input": "m = 3, n = 3, ops = [[2,2],[3,3]]",
      "output": "4"
    },
    {
      "input": "m = 3, n = 3, ops = [[2,2],[3,3],[3,3],[3,3],[2,2],[3,3],[3,3],[3,3],[2,2],[3,3],[3,3],[3,3]]",
      "output": "4"
    },
    {
      "input": "m = 3, n = 3, ops = []",
      "output": "9"
    }
  ]
};

export default problem;
