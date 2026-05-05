const problem = {
  "id": 490,
  "title": "Construct String from Binary Tree",
  "slug": "construct-string-from-binary-tree",
  "difficulty": "Medium",
  "topics": [
    "strings",
    "dfs"
  ],
  "statement": "Given the root node of a binary tree, your task is to create a string representation of the tree following a specific set of formatting rules. The representation should be based on a preorder traversal of the binary tree and must adhere to the following guidelines: Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [1,2,3,4]",
      "output": "\"1(2(4))(3)\""
    },
    {
      "input": "root = [1,2,3,null,4]",
      "output": "\"1(2()(4))(3)\""
    }
  ],
  "testcases": [
    {
      "input": "root = [1,2,3,4]",
      "output": "\"1(2(4))(3)\""
    },
    {
      "input": "root = [1,2,3,null,4]",
      "output": "\"1(2()(4))(3)\""
    }
  ]
};

export default problem;
