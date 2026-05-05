const problem = {
  "id": 153,
  "title": "Find Minimum in Rotated Sorted Array",
  "slug": "find-minimum-in-rotated-sorted-array",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Suppose an array of length n sorted in ascending order is rotated between 1 and n times. For example, the array nums = [0,1,2,4,5,6,7] might become: Notice that rotating an array [a[0], a[1], a[2], ..., a[n-1]] 1 time results in the array [a[n-1], a[0], a[1], a[2], ..., a[n-2]]. Given the sorted rotated array nums of unique elements, return the minimum element of this array. You must write an algorithm that runs in O(log n) time. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [3,4,5,1,2]",
      "output": "1"
    },
    {
      "input": "nums = [4,5,6,7,0,1,2]",
      "output": "0"
    },
    {
      "input": "nums = [11,13,15,17]",
      "output": "11"
    }
  ],
  "testcases": [
    {
      "input": "nums = [3,4,5,1,2]",
      "output": "1"
    },
    {
      "input": "nums = [4,5,6,7,0,1,2]",
      "output": "0"
    },
    {
      "input": "nums = [11,13,15,17]",
      "output": "11"
    }
  ]
};

export default problem;
