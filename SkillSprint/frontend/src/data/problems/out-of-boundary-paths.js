const problem = {
  "id": 468,
  "title": "Out of Boundary Paths",
  "slug": "out-of-boundary-paths",
  "difficulty": "Medium",
  "topics": [
    "dp"
  ],
  "statement": "There is an m x n grid with a ball. The ball is initially at the position [startRow, startColumn]. You are allowed to move the ball to one of the four adjacent cells in the grid (possibly out of the grid crossing the grid boundary). You can apply at most maxMove moves to the ball. Given the five integers m, n, maxMove, startRow, startColumn, return the number of paths to move the ball out of the grid boundary. Since the answer can be very large, return it modulo 109 + 7. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "m = 2, n = 2, maxMove = 2, startRow = 0, startColumn = 0",
      "output": "6"
    },
    {
      "input": "m = 1, n = 3, maxMove = 3, startRow = 0, startColumn = 1",
      "output": "12"
    }
  ],
  "testcases": [
    {
      "input": "m = 2, n = 2, maxMove = 2, startRow = 0, startColumn = 0",
      "output": "6"
    },
    {
      "input": "m = 1, n = 3, maxMove = 3, startRow = 0, startColumn = 1",
      "output": "12"
    }
  ]
};

export default problem;
