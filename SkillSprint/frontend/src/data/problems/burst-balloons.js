const problem = {
  "id": 265,
  "title": "Burst Balloons",
  "slug": "burst-balloons",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "dp"
  ],
  "statement": "You are given n balloons, indexed from 0 to n - 1. Each balloon is painted with a number on it represented by an array nums. You are asked to burst all the balloons. If you burst the ith balloon, you will get nums[i - 1] * nums[i] * nums[i + 1] coins. If i - 1 or i + 1 goes out of bounds of the array, then treat it as if there is a balloon with a 1 painted on it. Return the maximum coins you can collect by bursting the balloons wisely. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [3,1,5,8]",
      "output": "167"
    },
    {
      "input": "nums = [1,5]",
      "output": "10"
    }
  ],
  "testcases": [
    {
      "input": "nums = [3,1,5,8]",
      "output": "167"
    },
    {
      "input": "nums = [1,5]",
      "output": "10"
    }
  ]
};

export default problem;
