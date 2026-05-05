const problem = {
  "id": 220,
  "title": "Summary Ranges",
  "slug": "summary-ranges",
  "difficulty": "Easy",
  "topics": [
    "arrays"
  ],
  "statement": "You are given a sorted unique integer array nums. A range [a,b] is the set of all integers from a to b (inclusive). Return the smallest sorted list of ranges that cover all the numbers in the array exactly. That is, each element of nums is covered by exactly one of the ranges, and there is no integer x such that x is in one of the ranges but not in nums. Each range [a,b] in the list should be output as: Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [0,1,2,4,5,7]",
      "output": "[\"0->2\",\"4->5\",\"7\"]"
    },
    {
      "input": "nums = [0,2,3,4,6,8,9]",
      "output": "[\"0\",\"2->4\",\"6\",\"8->9\"]"
    }
  ],
  "testcases": [
    {
      "input": "nums = [0,1,2,4,5,7]",
      "output": "[\"0->2\",\"4->5\",\"7\"]"
    },
    {
      "input": "nums = [0,2,3,4,6,8,9]",
      "output": "[\"0\",\"2->4\",\"6\",\"8->9\"]"
    }
  ]
};

export default problem;
