const problem = {
  "id": 271,
  "title": "Create Maximum Number",
  "slug": "create-maximum-number",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "greedy"
  ],
  "statement": "You are given two integer arrays nums1 and nums2 of lengths m and n respectively. nums1 and nums2 represent the digits of two numbers. You are also given an integer k. Create the maximum number of length k <= m + n from digits of the two numbers. The relative order of the digits from the same array must be preserved. Return an array of the k digits representing the answer. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums1 = [3,4,6,5], nums2 = [9,1,2,5,8,3], k = 5",
      "output": "[9,8,6,5,3]"
    },
    {
      "input": "nums1 = [6,7], nums2 = [6,0,4], k = 5",
      "output": "[6,7,6,0,4]"
    },
    {
      "input": "nums1 = [3,9], nums2 = [8,9], k = 3",
      "output": "[9,8,9]"
    }
  ],
  "testcases": [
    {
      "input": "nums1 = [3,4,6,5], nums2 = [9,1,2,5,8,3], k = 5",
      "output": "[9,8,6,5,3]"
    },
    {
      "input": "nums1 = [6,7], nums2 = [6,0,4], k = 5",
      "output": "[6,7,6,0,4]"
    },
    {
      "input": "nums1 = [3,9], nums2 = [8,9], k = 3",
      "output": "[9,8,9]"
    }
  ]
};

export default problem;
