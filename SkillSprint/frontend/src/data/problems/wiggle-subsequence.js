const problem = {
  "id": 307,
  "title": "Wiggle Subsequence",
  "slug": "wiggle-subsequence",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "dp",
    "greedy"
  ],
  "statement": "A wiggle sequence is a sequence where the differences between successive numbers strictly alternate between positive and negative. The first difference (if one exists) may be either positive or negative. A sequence with one element and a sequence with two non-equal elements are trivially wiggle sequences. A subsequence is obtained by deleting some elements (possibly zero) from the original sequence, leaving the remaining elements in their original order. Given an integer array nums, return the length of the longest wiggle subsequence of nums. Example 1: Example 2: Example 3: Constraints: Follow up: Could you solve this in O(n) time?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [1,7,4,9,2,5]",
      "output": "6"
    },
    {
      "input": "nums = [1,17,5,10,13,15,10,5,16,8]",
      "output": "7"
    },
    {
      "input": "nums = [1,2,3,4,5,6,7,8,9]",
      "output": "2"
    }
  ],
  "testcases": [
    {
      "input": "nums = [1,7,4,9,2,5]",
      "output": "6"
    },
    {
      "input": "nums = [1,17,5,10,13,15,10,5,16,8]",
      "output": "7"
    },
    {
      "input": "nums = [1,2,3,4,5,6,7,8,9]",
      "output": "2"
    }
  ]
};

export default problem;
