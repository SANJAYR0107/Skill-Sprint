const problem = {
  "id": 470,
  "title": "Shortest Unsorted Continuous Subarray",
  "slug": "shortest-unsorted-continuous-subarray",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "greedy"
  ],
  "statement": "Given an integer array nums, you need to find one continuous subarray such that if you only sort this subarray in non-decreasing order, then the whole array will be sorted in non-decreasing order. Return the shortest such subarray and output its length. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [2,6,4,8,10,9,15]",
      "output": "5"
    },
    {
      "input": "nums = [1,2,3,4]",
      "output": "0"
    },
    {
      "input": "nums = [1]",
      "output": "0"
    }
  ],
  "testcases": [
    {
      "input": "nums = [2,6,4,8,10,9,15]",
      "output": "5"
    },
    {
      "input": "nums = [1,2,3,4]",
      "output": "0"
    },
    {
      "input": "nums = [1]",
      "output": "0"
    }
  ]
};

export default problem;
