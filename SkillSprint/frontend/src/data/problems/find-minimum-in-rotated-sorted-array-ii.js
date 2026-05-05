const problem = {
  "id": 154,
  "title": "Find Minimum in Rotated Sorted Array II",
  "slug": "find-minimum-in-rotated-sorted-array-ii",
  "difficulty": "Hard",
  "topics": [
    "arrays"
  ],
  "statement": "Suppose an array of length n sorted in ascending order is rotated between 1 and n times. For example, the array nums = [0,1,4,4,5,6,7] might become: Notice that rotating an array [a[0], a[1], a[2], ..., a[n-1]] 1 time results in the array [a[n-1], a[0], a[1], a[2], ..., a[n-2]]. Given the sorted rotated array nums that may contain duplicates, return the minimum element of this array. You must decrease the overall operation steps as much as possible. Example 1: Example 2: Constraints: Follow up: This problem is similar to Find Minimum in Rotated Sorted Array, but nums may contain duplicates. Would this affect the runtime complexity? How and why?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [1,3,5]",
      "output": "1"
    },
    {
      "input": "nums = [2,2,2,0,1]",
      "output": "0"
    }
  ],
  "testcases": [
    {
      "input": "nums = [1,3,5]",
      "output": "1"
    },
    {
      "input": "nums = [2,2,2,0,1]",
      "output": "0"
    }
  ]
};

export default problem;
