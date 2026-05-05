const problem = {
  "id": 304,
  "title": "Find K Pairs with Smallest Sums",
  "slug": "find-k-pairs-with-smallest-sums",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "You are given two integer arrays nums1 and nums2 sorted in non-decreasing order and an integer k. Define a pair (u, v) which consists of one element from the first array and one element from the second array. Return the k pairs (u1, v1), (u2, v2), ..., (uk, vk) with the smallest sums. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums1 = [1,7,11], nums2 = [2,4,6], k = 3",
      "output": "[[1,2],[1,4],[1,6]]"
    },
    {
      "input": "nums1 = [1,1,2], nums2 = [1,2,3], k = 2",
      "output": "[[1,1],[1,1]]"
    }
  ],
  "testcases": [
    {
      "input": "nums1 = [1,7,11], nums2 = [2,4,6], k = 3",
      "output": "[[1,2],[1,4],[1,6]]"
    },
    {
      "input": "nums1 = [1,1,2], nums2 = [1,2,3], k = 2",
      "output": "[[1,1],[1,1]]"
    }
  ]
};

export default problem;
