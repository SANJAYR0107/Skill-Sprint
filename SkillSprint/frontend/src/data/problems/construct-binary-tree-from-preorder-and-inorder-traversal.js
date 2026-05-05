const problem = {
  "id": 105,
  "title": "Construct Binary Tree from Preorder and Inorder Traversal",
  "slug": "construct-binary-tree-from-preorder-and-inorder-traversal",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "hash"
  ],
  "statement": "Given two integer arrays preorder and inorder where preorder is the preorder traversal of a binary tree and inorder is the inorder traversal of the same tree, construct and return the binary tree. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]",
      "output": "[3,9,20,null,null,15,7]"
    },
    {
      "input": "preorder = [-1], inorder = [-1]",
      "output": "[-1]"
    }
  ],
  "testcases": [
    {
      "input": "preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]",
      "output": "[3,9,20,null,null,15,7]"
    },
    {
      "input": "preorder = [-1], inorder = [-1]",
      "output": "[-1]"
    }
  ]
};

export default problem;
