const problem = {
  "id": 431,
  "title": "Continuous Subarray Sum",
  "slug": "continuous-subarray-sum",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "hash",
    "math"
  ],
  "statement": "Given an integer array nums and an integer k, return true if nums has a good subarray or false otherwise. A good subarray is a subarray where: Note that: Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [23,2,4,6,7], k = 6",
      "output": "true"
    },
    {
      "input": "nums = [23,2,6,4,7], k = 6",
      "output": "true"
    },
    {
      "input": "nums = [23,2,6,4,7], k = 13",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "nums = [23,2,4,6,7], k = 6",
      "output": "true"
    },
    {
      "input": "nums = [23,2,6,4,7], k = 6",
      "output": "true"
    },
    {
      "input": "nums = [23,2,6,4,7], k = 13",
      "output": "false"
    }
  ]
};

export default problem;
