const problem = {
  "id": 371,
  "title": "Minimum Number of Arrows to Burst Balloons",
  "slug": "minimum-number-of-arrows-to-burst-balloons",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "greedy"
  ],
  "statement": "There are some spherical balloons taped onto a flat wall that represents the XY-plane. The balloons are represented as a 2D integer array points where points[i] = [xstart, xend] denotes a balloon whose horizontal diameter stretches between xstart and xend. You do not know the exact y-coordinates of the balloons. Arrows can be shot up directly vertically (in the positive y-direction) from different points along the x-axis. A balloon with xstart and xend is burst by an arrow shot at x if xstart <= x <= xend. There is no limit to the number of arrows that can be shot. A shot arrow keeps traveling up infinitely, bursting any balloons in its path. Given the array points, return the minimum number of arrows that must be shot to burst all balloons. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "points = [[10,16],[2,8],[1,6],[7,12]]",
      "output": "2"
    },
    {
      "input": "points = [[1,2],[3,4],[5,6],[7,8]]",
      "output": "4"
    },
    {
      "input": "points = [[1,2],[2,3],[3,4],[4,5]]",
      "output": "2"
    }
  ],
  "testcases": [
    {
      "input": "points = [[10,16],[2,8],[1,6],[7,12]]",
      "output": "2"
    },
    {
      "input": "points = [[1,2],[3,4],[5,6],[7,8]]",
      "output": "4"
    },
    {
      "input": "points = [[1,2],[2,3],[3,4],[4,5]]",
      "output": "2"
    }
  ]
};

export default problem;
