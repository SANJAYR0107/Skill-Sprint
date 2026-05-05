const problem = {
  "id": 103,
  "title": "Binary Tree Zigzag Level Order Traversal",
  "slug": "binary-tree-zigzag-level-order-traversal",
  "difficulty": "Medium",
  "topics": [
    "bfs"
  ],
  "statement": "Given the root of a binary tree, return the zigzag level order traversal of its nodes' values. (i.e., from left to right, then right to left for the next level and alternate between). Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [3,9,20,null,null,15,7]",
      "output": "[[3],[20,9],[15,7]]"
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
      "output": "[[3],[20,9],[15,7]]"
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
