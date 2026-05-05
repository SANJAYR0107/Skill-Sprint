const problem = {
  "id": 357,
  "title": "Non-overlapping Intervals",
  "slug": "non-overlapping-intervals",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "dp",
    "greedy"
  ],
  "statement": "Given an array of intervals intervals where intervals[i] = [starti, endi], return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping. Note that intervals which only touch at a point are non-overlapping. For example, [1, 2] and [2, 3] are non-overlapping. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "intervals = [[1,2],[2,3],[3,4],[1,3]]",
      "output": "1"
    },
    {
      "input": "intervals = [[1,2],[1,2],[1,2]]",
      "output": "2"
    },
    {
      "input": "intervals = [[1,2],[2,3]]",
      "output": "0"
    }
  ],
  "testcases": [
    {
      "input": "intervals = [[1,2],[2,3],[3,4],[1,3]]",
      "output": "1"
    },
    {
      "input": "intervals = [[1,2],[1,2],[1,2]]",
      "output": "2"
    },
    {
      "input": "intervals = [[1,2],[2,3]]",
      "output": "0"
    }
  ]
};

export default problem;
