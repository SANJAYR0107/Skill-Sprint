const problem = {
  "id": 144,
  "title": "Binary Tree Preorder Traversal",
  "slug": "binary-tree-preorder-traversal",
  "difficulty": "Easy",
  "topics": [
    "dfs"
  ],
  "statement": "Given the root of a binary tree, return the preorder traversal of its nodes' values. Example 1: Example 2: Example 3: Example 4: Constraints: Follow up: Recursive solution is trivial, could you do it iteratively?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [1,null,2,3]",
      "output": "[1,2,3]"
    },
    {
      "input": "root = [1,2,3,4,5,null,8,null,null,6,7,9]",
      "output": "[1,2,4,5,6,7,3,8,9]"
    },
    {
      "input": "root = []",
      "output": "[]"
    },
    {
      "input": "root = [1]",
      "output": "[1]"
    }
  ],
  "testcases": [
    {
      "input": "root = [1,null,2,3]",
      "output": "[1,2,3]"
    },
    {
      "input": "root = [1,2,3,4,5,null,8,null,null,6,7,9]",
      "output": "[1,2,4,5,6,7,3,8,9]"
    },
    {
      "input": "root = []",
      "output": "[]"
    },
    {
      "input": "root = [1]",
      "output": "[1]"
    }
  ]
};

export default problem;
