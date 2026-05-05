const problem = {
  "id": 157,
  "title": "Find Peak Element",
  "slug": "find-peak-element",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "A peak element is an element that is strictly greater than its neighbors. Given a 0-indexed integer array nums, find a peak element, and return its index. If the array contains multiple peaks, return the index to any of the peaks. You may imagine that nums[-1] = nums[n] = -∞. In other words, an element is always considered to be strictly greater than a neighbor that is outside the array. You must write an algorithm that runs in O(log n) time. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [1,2,3,1]",
      "output": "2"
    },
    {
      "input": "nums = [1,2,1,3,5,6,4]",
      "output": "5"
    }
  ],
  "testcases": [
    {
      "input": "nums = [1,2,3,1]",
      "output": "2"
    },
    {
      "input": "nums = [1,2,1,3,5,6,4]",
      "output": "5"
    }
  ]
};

export default problem;
