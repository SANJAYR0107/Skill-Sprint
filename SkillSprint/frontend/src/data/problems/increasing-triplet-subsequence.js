const problem = {
  "id": 281,
  "title": "Increasing Triplet Subsequence",
  "slug": "increasing-triplet-subsequence",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "greedy"
  ],
  "statement": "Given an integer array nums, return true if there exists a triple of indices (i, j, k) such that i < j < k and nums[i] < nums[j] < nums[k]. If no such indices exists, return false. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [1,2,3,4,5]",
      "output": "true"
    },
    {
      "input": "nums = [5,4,3,2,1]",
      "output": "false"
    },
    {
      "input": "nums = [2,1,5,0,4,6]",
      "output": "true"
    }
  ],
  "testcases": [
    {
      "input": "nums = [1,2,3,4,5]",
      "output": "true"
    },
    {
      "input": "nums = [5,4,3,2,1]",
      "output": "false"
    },
    {
      "input": "nums = [2,1,5,0,4,6]",
      "output": "true"
    }
  ]
};

export default problem;
