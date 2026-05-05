const problem = {
  "id": 51,
  "title": "N-Queens",
  "slug": "n-queens",
  "difficulty": "Hard",
  "topics": [
    "arrays"
  ],
  "statement": "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other. Given an integer n, return all distinct solutions to the n-queens puzzle. You may return the answer in any order. Each solution contains a distinct board configuration of the n-queens' placement, where 'Q' and '.' both indicate a queen and an empty space, respectively. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "n = 4",
      "output": "[[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],[\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]"
    },
    {
      "input": "n = 1",
      "output": "[[\"Q\"]]"
    }
  ],
  "testcases": [
    {
      "input": "n = 4",
      "output": "[[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],[\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]"
    },
    {
      "input": "n = 1",
      "output": "[[\"Q\"]]"
    }
  ]
};

export default problem;
