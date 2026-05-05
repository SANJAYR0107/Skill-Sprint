const problem = {
  "id": 346,
  "title": "Battleships in a Board",
  "slug": "battleships-in-a-board",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "dfs"
  ],
  "statement": "Given an m x n matrix board where each cell is a battleship 'X' or empty '.', return the number of the battleships on board. Battleships can only be placed horizontally or vertically on board. In other words, they can only be made of the shape 1 x k (1 row, k columns) or k x 1 (k rows, 1 column), where k can be of any size. At least one horizontal or vertical cell separates between two battleships (i.e., there are no adjacent battleships). Example 1: Example 2: Constraints: Follow up: Could you do it in one-pass, using only O(1) extra memory and without modifying the values board?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "board = [[\"X\",\".\",\".\",\"X\"],[\".\",\".\",\".\",\"X\"],[\".\",\".\",\".\",\"X\"]]",
      "output": "2"
    },
    {
      "input": "board = [[\".\"]]",
      "output": "0"
    }
  ],
  "testcases": [
    {
      "input": "board = [[\"X\",\".\",\".\",\"X\"],[\".\",\".\",\".\",\"X\"],[\".\",\".\",\".\",\"X\"]]",
      "output": "2"
    },
    {
      "input": "board = [[\".\"]]",
      "output": "0"
    }
  ]
};

export default problem;
