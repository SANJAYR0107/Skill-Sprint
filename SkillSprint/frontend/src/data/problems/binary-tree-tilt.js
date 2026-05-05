const problem = {
  "id": 460,
  "title": "Binary Tree Tilt",
  "slug": "binary-tree-tilt",
  "difficulty": "Easy",
  "topics": [
    "dfs"
  ],
  "statement": "Given the root of a binary tree, return the sum of every tree node's tilt. The tilt of a tree node is the absolute difference between the sum of all left subtree node values and all right subtree node values. If a node does not have a left child, then the sum of the left subtree node values is treated as 0. The rule is similar if the node does not have a right child. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [1,2,3]",
      "output": "1"
    },
    {
      "input": "root = [4,2,9,3,5,null,7]",
      "output": "15"
    },
    {
      "input": "root = [21,7,14,1,1,2,2,3,3]",
      "output": "9"
    }
  ],
  "testcases": [
    {
      "input": "root = [1,2,3]",
      "output": "1"
    },
    {
      "input": "root = [4,2,9,3,5,null,7]",
      "output": "15"
    },
    {
      "input": "root = [21,7,14,1,1,2,2,3,3]",
      "output": "9"
    }
  ]
};

export default problem;
