const problem = {
  "id": 480,
  "title": "Valid Square",
  "slug": "valid-square",
  "difficulty": "Medium",
  "topics": [
    "math"
  ],
  "statement": "Given the coordinates of four points in 2D space p1, p2, p3 and p4, return true if the four points construct a square. The coordinate of a point pi is represented as [xi, yi]. The input is not given in any order. A valid square has four equal sides with positive length and four equal angles (90-degree angles). Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "p1 = [0,0], p2 = [1,1], p3 = [1,0], p4 = [0,1]",
      "output": "true"
    },
    {
      "input": "p1 = [0,0], p2 = [1,1], p3 = [1,0], p4 = [0,12]",
      "output": "false"
    },
    {
      "input": "p1 = [1,0], p2 = [-1,0], p3 = [0,1], p4 = [0,-1]",
      "output": "true"
    }
  ],
  "testcases": [
    {
      "input": "p1 = [0,0], p2 = [1,1], p3 = [1,0], p4 = [0,1]",
      "output": "true"
    },
    {
      "input": "p1 = [0,0], p2 = [1,1], p3 = [1,0], p4 = [0,12]",
      "output": "false"
    },
    {
      "input": "p1 = [1,0], p2 = [-1,0], p3 = [0,1], p4 = [0,-1]",
      "output": "true"
    }
  ]
};

export default problem;
