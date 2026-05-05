const problem = {
  "id": 107,
  "title": "Binary Tree Level Order Traversal II",
  "slug": "binary-tree-level-order-traversal-ii",
  "difficulty": "Medium",
  "topics": [
    "bfs"
  ],
  "statement": "Given the root of a binary tree, return the bottom-up level order traversal of its nodes' values. (i.e., from left to right, level by level from leaf to root). Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [3,9,20,null,null,15,7]",
      "output": "[[15,7],[9,20],[3]]"
    },
    {
      "input": "root = [1]",
      "output": "[[1]]"
    },
    {
      "input": "root = []",
      "output": "[]"
    }
  ],
  "testcases": [
    {
      "input": "root = [3,9,20,null,null,15,7]",
      "output": "[[15,7],[9,20],[3]]"
    },
    {
      "input": "root = [1]",
      "output": "[[1]]"
    },
    {
      "input": "root = []",
      "output": "[]"
    }
  ]
};

export default problem;
