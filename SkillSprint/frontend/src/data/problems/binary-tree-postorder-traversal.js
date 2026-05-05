const problem = {
  "id": 145,
  "title": "Binary Tree Postorder Traversal",
  "slug": "binary-tree-postorder-traversal",
  "difficulty": "Easy",
  "topics": [
    "dfs"
  ],
  "statement": "Given the root of a binary tree, return the postorder traversal of its nodes' values. Example 1: Example 2: Example 3: Example 4: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [1,null,2,3]",
      "output": "[3,2,1]"
    },
    {
      "input": "root = [1,2,3,4,5,null,8,null,null,6,7,9]",
      "output": "[4,6,7,5,2,9,8,3,1]"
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
      "output": "[3,2,1]"
    },
    {
      "input": "root = [1,2,3,4,5,null,8,null,null,6,7,9]",
      "output": "[4,6,7,5,2,9,8,3,1]"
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
