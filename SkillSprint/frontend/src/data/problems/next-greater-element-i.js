const problem = {
  "id": 408,
  "title": "Next Greater Element I",
  "slug": "next-greater-element-i",
  "difficulty": "Easy",
  "topics": [
    "arrays",
    "hash"
  ],
  "statement": "The next greater element of some element x in an array is the first greater element that is to the right of x in the same array. You are given two distinct 0-indexed integer arrays nums1 and nums2, where nums1 is a subset of nums2. For each 0 <= i < nums1.length, find the index j such that nums1[i] == nums2[j] and determine the next greater element of nums2[j] in nums2. If there is no next greater element, then the answer for this query is -1. Return an array ans of length nums1.length such that ans[i] is the next greater element as described above. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums1 = [4,1,2], nums2 = [1,3,4,2]",
      "output": "[-1,3,-1]"
    },
    {
      "input": "nums1 = [2,4], nums2 = [1,2,3,4]",
      "output": "[3,-1]"
    }
  ],
  "testcases": [
    {
      "input": "nums1 = [4,1,2], nums2 = [1,3,4,2]",
      "output": "[-1,3,-1]"
    },
    {
      "input": "nums1 = [2,4], nums2 = [1,2,3,4]",
      "output": "[3,-1]"
    }
  ]
};

export default problem;
