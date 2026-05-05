const problem = {
  "id": 403,
  "title": "Non-decreasing Subsequences",
  "slug": "non-decreasing-subsequences",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "hash"
  ],
  "statement": "Given an integer array nums, return all the different possible non-decreasing subsequences of the given array with at least two elements. You may return the answer in any order. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [4,6,7,7]",
      "output": "[[4,6],[4,6,7],[4,6,7,7],[4,7],[4,7,7],[6,7],[6,7,7],[7,7]]"
    },
    {
      "input": "nums = [4,4,3,2,1]",
      "output": "[[4,4]]"
    }
  ],
  "testcases": [
    {
      "input": "nums = [4,6,7,7]",
      "output": "[[4,6],[4,6,7],[4,6,7,7],[4,7],[4,7,7],[6,7],[6,7,7],[7,7]]"
    },
    {
      "input": "nums = [4,4,3,2,1]",
      "output": "[[4,4]]"
    }
  ]
};

export default problem;
