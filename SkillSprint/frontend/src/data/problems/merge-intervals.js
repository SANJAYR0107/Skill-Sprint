const problem = {
  "id": 56,
  "title": "Merge Intervals",
  "slug": "merge-intervals",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
      "output": "[[1,6],[8,10],[15,18]]"
    },
    {
      "input": "intervals = [[1,4],[4,5]]",
      "output": "[[1,5]]"
    }
  ],
  "testcases": [
    {
      "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
      "output": "[[1,6],[8,10],[15,18]]"
    },
    {
      "input": "intervals = [[1,4],[4,5]]",
      "output": "[[1,5]]"
    }
  ]
};

export default problem;
