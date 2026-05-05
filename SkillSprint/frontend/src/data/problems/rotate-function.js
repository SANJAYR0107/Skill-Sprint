const problem = {
  "id": 326,
  "title": "Rotate Function",
  "slug": "rotate-function",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "math",
    "dp"
  ],
  "statement": "You are given an integer array nums of length n. Assume arrk to be an array obtained by rotating nums by k positions clock-wise. We define the rotation function F on nums as follow: Return the maximum value of F(0), F(1), ..., F(n-1). The test cases are generated so that the answer fits in a 32-bit integer. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [4,3,2,6]",
      "output": "26"
    },
    {
      "input": "nums = [100]",
      "output": "0"
    }
  ],
  "testcases": [
    {
      "input": "nums = [4,3,2,6]",
      "output": "26"
    },
    {
      "input": "nums = [100]",
      "output": "0"
    }
  ]
};

export default problem;
