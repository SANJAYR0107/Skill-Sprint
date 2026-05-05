const problem = {
  "id": 231,
  "title": "Sliding Window Maximum",
  "slug": "sliding-window-maximum",
  "difficulty": "Hard",
  "topics": [
    "arrays"
  ],
  "statement": "You are given an array of integers nums, there is a sliding window of size k which is moving from the very left of the array to the very right. You can only see the k numbers in the window. Each time the sliding window moves right by one position. Return the max sliding window. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [1,3,-1,-3,5,3,6,7], k = 3",
      "output": "[3,3,5,5,6,7]"
    },
    {
      "input": "nums = [1], k = 1",
      "output": "[1]"
    }
  ],
  "testcases": [
    {
      "input": "nums = [1,3,-1,-3,5,3,6,7], k = 3",
      "output": "[3,3,5,5,6,7]"
    },
    {
      "input": "nums = [1], k = 1",
      "output": "[1]"
    }
  ]
};

export default problem;
