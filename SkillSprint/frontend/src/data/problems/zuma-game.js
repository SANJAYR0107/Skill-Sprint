const problem = {
  "id": 402,
  "title": "Zuma Game",
  "slug": "zuma-game",
  "difficulty": "Hard",
  "topics": [
    "strings",
    "dp",
    "bfs"
  ],
  "statement": "You are playing a variation of the game Zuma. In this variation of Zuma, there is a single row of colored balls on a board, where each ball can be colored red 'R', yellow 'Y', blue 'B', green 'G', or white 'W'. You also have several colored balls in your hand. Your goal is to clear all of the balls from the board. On each turn: Given a string board, representing the row of balls on the board, and a string hand, representing the balls in your hand, return the minimum number of balls you have to insert to clear all the balls from the board. If you cannot clear all the balls from the board using the balls in your hand, return -1. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "board = \"WRRBBW\", hand = \"RB\"",
      "output": "-1"
    },
    {
      "input": "board = \"WWRRBBWW\", hand = \"WRBRW\"",
      "output": "2"
    },
    {
      "input": "board = \"G\", hand = \"GGGGG\"",
      "output": "2"
    }
  ],
  "testcases": [
    {
      "input": "board = \"WRRBBW\", hand = \"RB\"",
      "output": "-1"
    },
    {
      "input": "board = \"WWRRBBWW\", hand = \"WRBRW\"",
      "output": "2"
    },
    {
      "input": "board = \"G\", hand = \"GGGGG\"",
      "output": "2"
    }
  ]
};

export default problem;
