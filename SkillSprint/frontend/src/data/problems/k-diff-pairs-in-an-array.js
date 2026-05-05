const problem = {
  "id": 438,
  "title": "K-diff Pairs in an Array",
  "slug": "k-diff-pairs-in-an-array",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "hash"
  ],
  "statement": "Given an array of integers nums and an integer k, return the number of unique k-diff pairs in the array. A k-diff pair is an integer pair (nums[i], nums[j]), where the following are true: Notice that |val| denotes the absolute value of val. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [3,1,4,1,5], k = 2",
      "output": "2"
    },
    {
      "input": "nums = [1,2,3,4,5], k = 1",
      "output": "4"
    },
    {
      "input": "nums = [1,3,1,5,4], k = 0",
      "output": "1"
    }
  ],
  "testcases": [
    {
      "input": "nums = [3,1,4,1,5], k = 2",
      "output": "2"
    },
    {
      "input": "nums = [1,2,3,4,5], k = 1",
      "output": "4"
    },
    {
      "input": "nums = [1,3,1,5,4], k = 0",
      "output": "1"
    }
  ]
};

export default problem;
