const problem = {
  "id": 337,
  "title": "Trapping Rain Water II",
  "slug": "trapping-rain-water-ii",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "bfs"
  ],
  "statement": "Given an m x n integer matrix heightMap representing the height of each unit cell in a 2D elevation map, return the volume of water it can trap after raining. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "heightMap = [[1,4,3,1,3,2],[3,2,1,3,2,4],[2,3,3,2,3,1]]",
      "output": "4"
    },
    {
      "input": "heightMap = [[3,3,3,3,3],[3,2,2,2,3],[3,2,1,2,3],[3,2,2,2,3],[3,3,3,3,3]]",
      "output": "10"
    }
  ],
  "testcases": [
    {
      "input": "heightMap = [[1,4,3,1,3,2],[3,2,1,3,2,4],[2,3,3,2,3,1]]",
      "output": "4"
    },
    {
      "input": "heightMap = [[3,3,3,3,3],[3,2,2,2,3],[3,2,1,2,3],[3,2,2,2,3],[3,3,3,3,3]]",
      "output": "10"
    }
  ]
};

export default problem;
