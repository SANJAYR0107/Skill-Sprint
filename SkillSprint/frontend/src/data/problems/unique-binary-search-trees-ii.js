const problem = {
  "id": 95,
  "title": "Unique Binary Search Trees II",
  "slug": "unique-binary-search-trees-ii",
  "difficulty": "Medium",
  "topics": [
    "dp"
  ],
  "statement": "Given an integer n, return all the structurally unique BST's (binary search trees), which has exactly n nodes of unique values from 1 to n. Return the answer in any order. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "n = 3",
      "output": "[[1,null,2,null,3],[1,null,3,2],[2,1,3],[3,1,null,null,2],[3,2,null,1]]"
    },
    {
      "input": "n = 1",
      "output": "[[1]]"
    }
  ],
  "testcases": [
    {
      "input": "n = 3",
      "output": "[[1,null,2,null,3],[1,null,3,2],[2,1,3],[3,1,null,null,2],[3,2,null,1]]"
    },
    {
      "input": "n = 1",
      "output": "[[1]]"
    }
  ]
};

export default problem;
