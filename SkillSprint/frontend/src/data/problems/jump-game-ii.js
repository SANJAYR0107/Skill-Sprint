const problem = {
  "id": 45,
  "title": "Jump Game II",
  "slug": "jump-game-ii",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "dp",
    "greedy"
  ],
  "statement": "You are given a 0-indexed array of integers nums of length n. You are initially positioned at nums[0]. Each element nums[i] represents the maximum length of a forward jump from index i. In other words, if you are at nums[i], you can jump to any nums[i + j] where: Return the minimum number of jumps to reach nums[n - 1]. The test cases are generated such that you can reach nums[n - 1]. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [2,3,1,1,4]",
      "output": "2"
    },
    {
      "input": "nums = [2,3,0,1,4]",
      "output": "2"
    }
  ],
  "testcases": [
    {
      "input": "nums = [2,3,1,1,4]",
      "output": "2"
    },
    {
      "input": "nums = [2,3,0,1,4]",
      "output": "2"
    }
  ]
};

export default problem;
