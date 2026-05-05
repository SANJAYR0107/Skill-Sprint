const problem = {
  "id": 15,
  "title": "3Sum",
  "slug": "3sum",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0. Notice that the solution set must not contain duplicate triplets. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [-1,0,1,2,-1,-4]",
      "output": "[[-1,-1,2],[-1,0,1]]"
    },
    {
      "input": "nums = [0,1,1]",
      "output": "[]"
    },
    {
      "input": "nums = [0,0,0]",
      "output": "[[0,0,0]]"
    }
  ],
  "testcases": [
    {
      "input": "nums = [-1,0,1,2,-1,-4]",
      "output": "[[-1,-1,2],[-1,0,1]]"
    },
    {
      "input": "nums = [0,1,1]",
      "output": "[]"
    },
    {
      "input": "nums = [0,0,0]",
      "output": "[[0,0,0]]"
    }
  ]
};

export default problem;
