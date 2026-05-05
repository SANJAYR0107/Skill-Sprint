const problem = {
  "id": 382,
  "title": "Island Perimeter",
  "slug": "island-perimeter",
  "difficulty": "Easy",
  "topics": [
    "arrays",
    "dfs",
    "bfs"
  ],
  "statement": "You are given row x col grid representing a map where grid[i][j] = 1 represents land and grid[i][j] = 0 represents water. Grid cells are connected horizontally/vertically (not diagonally). The grid is completely surrounded by water, and there is exactly one island (i.e., one or more connected land cells). The island doesn't have \"lakes\", meaning the water inside isn't connected to the water around the island. One cell is a square with side length 1. The grid is rectangular, width and height don't exceed 100. Determine the perimeter of the island. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "grid = [[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]",
      "output": "16"
    },
    {
      "input": "grid = [[1]]",
      "output": "4"
    },
    {
      "input": "grid = [[1,0]]",
      "output": "4"
    }
  ],
  "testcases": [
    {
      "input": "grid = [[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]",
      "output": "16"
    },
    {
      "input": "grid = [[1]]",
      "output": "4"
    },
    {
      "input": "grid = [[1,0]]",
      "output": "4"
    }
  ]
};

export default problem;
