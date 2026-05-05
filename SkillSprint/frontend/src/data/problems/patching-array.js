const problem = {
  "id": 278,
  "title": "Patching Array",
  "slug": "patching-array",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "greedy"
  ],
  "statement": "Given a sorted integer array nums and an integer n, add/patch elements to the array such that any number in the range [1, n] inclusive can be formed by the sum of some elements in the array. Return the minimum number of patches required. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [1,3], n = 6",
      "output": "1"
    },
    {
      "input": "nums = [1,5,10], n = 20",
      "output": "2"
    },
    {
      "input": "nums = [1,2,2], n = 5",
      "output": "0"
    }
  ],
  "testcases": [
    {
      "input": "nums = [1,3], n = 6",
      "output": "1"
    },
    {
      "input": "nums = [1,5,10], n = 20",
      "output": "2"
    },
    {
      "input": "nums = [1,2,2], n = 5",
      "output": "0"
    }
  ]
};

export default problem;
