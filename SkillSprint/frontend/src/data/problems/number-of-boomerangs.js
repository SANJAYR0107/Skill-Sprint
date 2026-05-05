const problem = {
  "id": 366,
  "title": "Number of Boomerangs",
  "slug": "number-of-boomerangs",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "hash",
    "math"
  ],
  "statement": "You are given n points in the plane that are all distinct, where points[i] = [xi, yi]. A boomerang is a tuple of points (i, j, k) such that the distance between i and j equals the distance between i and k (the order of the tuple matters). Return the number of boomerangs. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "points = [[0,0],[1,0],[2,0]]",
      "output": "2"
    },
    {
      "input": "points = [[1,1],[2,2],[3,3]]",
      "output": "2"
    },
    {
      "input": "points = [[1,1]]",
      "output": "0"
    }
  ],
  "testcases": [
    {
      "input": "points = [[0,0],[1,0],[2,0]]",
      "output": "2"
    },
    {
      "input": "points = [[1,1],[2,2],[3,3]]",
      "output": "2"
    },
    {
      "input": "points = [[1,1]]",
      "output": "0"
    }
  ]
};

export default problem;
