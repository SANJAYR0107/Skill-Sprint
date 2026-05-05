const problem = {
  "id": 106,
  "title": "Construct Binary Tree from Inorder and Postorder Traversal",
  "slug": "construct-binary-tree-from-inorder-and-postorder-traversal",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "hash"
  ],
  "statement": "Given two integer arrays inorder and postorder where inorder is the inorder traversal of a binary tree and postorder is the postorder traversal of the same tree, construct and return the binary tree. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]",
      "output": "[3,9,20,null,null,15,7]"
    },
    {
      "input": "inorder = [-1], postorder = [-1]",
      "output": "[-1]"
    }
  ],
  "testcases": [
    {
      "input": "inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]",
      "output": "[3,9,20,null,null,15,7]"
    },
    {
      "input": "inorder = [-1], postorder = [-1]",
      "output": "[-1]"
    }
  ]
};

export default problem;
