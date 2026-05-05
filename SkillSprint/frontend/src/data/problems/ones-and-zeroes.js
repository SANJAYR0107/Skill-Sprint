const problem = {
  "id": 390,
  "title": "Ones and Zeroes",
  "slug": "ones-and-zeroes",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "strings",
    "dp"
  ],
  "statement": "You are given an array of binary strings strs and two integers m and n. Return the size of the largest subset of strs such that there are at most m 0's and n 1's in the subset. A set x is a subset of a set y if all elements of x are also elements of y. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "strs = [\"10\",\"0001\",\"111001\",\"1\",\"0\"], m = 5, n = 3",
      "output": "4"
    },
    {
      "input": "strs = [\"10\",\"0\",\"1\"], m = 1, n = 1",
      "output": "2"
    }
  ],
  "testcases": [
    {
      "input": "strs = [\"10\",\"0001\",\"111001\",\"1\",\"0\"], m = 5, n = 3",
      "output": "4"
    },
    {
      "input": "strs = [\"10\",\"0\",\"1\"], m = 1, n = 1",
      "output": "2"
    }
  ]
};

export default problem;
