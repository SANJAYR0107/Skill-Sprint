const problem = {
  "id": 251,
  "title": "Game of Life",
  "slug": "game-of-life",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "According to Wikipedia's article: \"The Game of Life, also known simply as Life, is a cellular automaton devised by the British mathematician John Horton Conway in 1970.\" The board is made up of an m x n grid of cells, where each cell has an initial state: live (represented by a 1) or dead (represented by a 0). Each cell interacts with its eight neighbors (horizontal, vertical, diagonal) using the following four rules (taken from the above Wikipedia article): The next state of the board is determined by applying the above rules simultaneously to every cell in the current state of the m x n grid board. In this process, births and deaths occur simultaneously. Given the current state of the board, update the board to reflect its next state. Note that you do not need to return anything. Example 1: Example 2: Constraints: Follow up:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "board = [[0,1,0],[0,0,1],[1,1,1],[0,0,0]]",
      "output": "[[0,0,0],[1,0,1],[0,1,1],[0,1,0]]"
    },
    {
      "input": "board = [[1,1],[1,0]]",
      "output": "[[1,1],[1,1]]"
    }
  ],
  "testcases": [
    {
      "input": "board = [[0,1,0],[0,0,1],[1,1,1],[0,0,0]]",
      "output": "[[0,0,0],[1,0,1],[0,1,1],[0,1,0]]"
    },
    {
      "input": "board = [[1,1],[1,0]]",
      "output": "[[1,1],[1,1]]"
    }
  ]
};

export default problem;
