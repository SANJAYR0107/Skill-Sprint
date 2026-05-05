const problem = {
  "id": 31,
  "title": "Next Permutation",
  "slug": "next-permutation",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "A permutation of an array of integers is an arrangement of its members into a sequence or linear order. The next permutation of an array of integers is the next lexicographically greater permutation of its integer. More formally, if all the permutations of the array are sorted in one container according to their lexicographical order, then the next permutation of that array is the permutation that follows it in the sorted container. If such arrangement is not possible, the array must be rearranged as the lowest possible order (i.e., sorted in ascending order). Given an array of integers nums, find the next permutation of nums. The replacement must be in place and use only constant extra memory. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [1,2,3]",
      "output": "[1,3,2]"
    },
    {
      "input": "nums = [3,2,1]",
      "output": "[1,2,3]"
    },
    {
      "input": "nums = [1,1,5]",
      "output": "[1,5,1]"
    }
  ],
  "testcases": [
    {
      "input": "nums = [1,2,3]",
      "output": "[1,3,2]"
    },
    {
      "input": "nums = [3,2,1]",
      "output": "[1,2,3]"
    },
    {
      "input": "nums = [1,1,5]",
      "output": "[1,5,1]"
    }
  ]
};

export default problem;
