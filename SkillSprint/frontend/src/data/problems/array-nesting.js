const problem = {
  "id": 462,
  "title": "Array Nesting",
  "slug": "array-nesting",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "dfs"
  ],
  "statement": "You are given an integer array nums of length n where nums is a permutation of the numbers in the range [0, n - 1]. You should build a set s[k] = {nums[k], nums[nums[k]], nums[nums[nums[k]]], ... } subjected to the following rule: Return the longest length of a set s[k]. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [5,4,0,3,1,6,2]",
      "output": "4"
    },
    {
      "input": "nums = [0,1,2]",
      "output": "1"
    }
  ],
  "testcases": [
    {
      "input": "nums = [5,4,0,3,1,6,2]",
      "output": "4"
    },
    {
      "input": "nums = [0,1,2]",
      "output": "1"
    }
  ]
};

export default problem;
