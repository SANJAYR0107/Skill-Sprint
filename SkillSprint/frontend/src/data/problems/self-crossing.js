const problem = {
  "id": 282,
  "title": "Self Crossing",
  "slug": "self-crossing",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "math"
  ],
  "statement": "You are given an array of integers distance. You start at the point (0, 0) on an X-Y plane, and you move distance[0] meters to the north, then distance[1] meters to the west, distance[2] meters to the south, distance[3] meters to the east, and so on. In other words, after each move, your direction changes counter-clockwise. Return true if your path crosses itself or false if it does not. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "distance = [2,1,1,2]",
      "output": "true"
    },
    {
      "input": "distance = [1,2,3,4]",
      "output": "false"
    },
    {
      "input": "distance = [1,1,1,2,1]",
      "output": "true"
    }
  ],
  "testcases": [
    {
      "input": "distance = [2,1,1,2]",
      "output": "true"
    },
    {
      "input": "distance = [1,2,3,4]",
      "output": "false"
    },
    {
      "input": "distance = [1,1,1,2,1]",
      "output": "true"
    }
  ]
};

export default problem;
