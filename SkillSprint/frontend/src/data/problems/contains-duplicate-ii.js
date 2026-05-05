const problem = {
  "id": 211,
  "title": "Contains Duplicate II",
  "slug": "contains-duplicate-ii",
  "difficulty": "Easy",
  "topics": [
    "arrays",
    "hash"
  ],
  "statement": "Given an integer array nums and an integer k, return true if there are two distinct indices i and j in the array such that nums[i] == nums[j] and abs(i - j) <= k. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [1,2,3,1], k = 3",
      "output": "true"
    },
    {
      "input": "nums = [1,0,1,1], k = 1",
      "output": "true"
    },
    {
      "input": "nums = [1,2,3,1,2,3], k = 2",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "nums = [1,2,3,1], k = 3",
      "output": "true"
    },
    {
      "input": "nums = [1,0,1,1], k = 1",
      "output": "true"
    },
    {
      "input": "nums = [1,2,3,1,2,3], k = 2",
      "output": "false"
    }
  ]
};

export default problem;
