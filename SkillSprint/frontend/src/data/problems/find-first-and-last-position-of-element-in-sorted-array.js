const problem = {
  "id": 34,
  "title": "Find First and Last Position of Element in Sorted Array",
  "slug": "find-first-and-last-position-of-element-in-sorted-array",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value. If target is not found in the array, return [-1, -1]. You must write an algorithm with O(log n) runtime complexity. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [5,7,7,8,8,10], target = 8",
      "output": "[3,4]"
    },
    {
      "input": "nums = [5,7,7,8,8,10], target = 6",
      "output": "[-1,-1]"
    },
    {
      "input": "nums = [], target = 0",
      "output": "[-1,-1]"
    }
  ],
  "testcases": [
    {
      "input": "nums = [5,7,7,8,8,10], target = 8",
      "output": "[3,4]"
    },
    {
      "input": "nums = [5,7,7,8,8,10], target = 6",
      "output": "[-1,-1]"
    },
    {
      "input": "nums = [], target = 0",
      "output": "[-1,-1]"
    }
  ]
};

export default problem;
