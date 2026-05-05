const problem = {
  "id": 375,
  "title": "132 Pattern",
  "slug": "132-pattern",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Given an array of n integers nums, a 132 pattern is a subsequence of three integers nums[i], nums[j] and nums[k] such that i < j < k and nums[i] < nums[k] < nums[j]. Return true if there is a 132 pattern in nums, otherwise, return false. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [1,2,3,4]",
      "output": "false"
    },
    {
      "input": "nums = [3,1,4,2]",
      "output": "true"
    },
    {
      "input": "nums = [-1,3,2,0]",
      "output": "true"
    }
  ],
  "testcases": [
    {
      "input": "nums = [1,2,3,4]",
      "output": "false"
    },
    {
      "input": "nums = [3,1,4,2]",
      "output": "true"
    },
    {
      "input": "nums = [-1,3,2,0]",
      "output": "true"
    }
  ]
};

export default problem;
