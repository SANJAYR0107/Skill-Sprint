const problem = {
  "id": 309,
  "title": "Kth Smallest Element in a Sorted Matrix",
  "slug": "kth-smallest-element-in-a-sorted-matrix",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Given an n x n matrix where each of the rows and columns is sorted in ascending order, return the kth smallest element in the matrix. Note that it is the kth smallest element in the sorted order, not the kth distinct element. You must find a solution with a memory complexity better than O(n2). Example 1: Example 2: Constraints: Follow up:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "matrix = [[1,5,9],[10,11,13],[12,13,15]], k = 8",
      "output": "13"
    },
    {
      "input": "matrix = [[-5]], k = 1",
      "output": "-5"
    }
  ],
  "testcases": [
    {
      "input": "matrix = [[1,5,9],[10,11,13],[12,13,15]], k = 8",
      "output": "13"
    },
    {
      "input": "matrix = [[-5]], k = 1",
      "output": "-5"
    }
  ]
};

export default problem;
