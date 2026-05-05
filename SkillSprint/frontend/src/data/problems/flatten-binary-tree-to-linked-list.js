const problem = {
  "id": 114,
  "title": "Flatten Binary Tree to Linked List",
  "slug": "flatten-binary-tree-to-linked-list",
  "difficulty": "Medium",
  "topics": [
    "dfs"
  ],
  "statement": "Given the root of a binary tree, flatten the tree into a \"linked list\": Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [1,2,5,3,4,null,6]",
      "output": "[1,null,2,null,3,null,4,null,5,null,6]"
    },
    {
      "input": "root = []",
      "output": "[]"
    },
    {
      "input": "root = [0]",
      "output": "[0]"
    }
  ],
  "testcases": [
    {
      "input": "root = [1,2,5,3,4,null,6]",
      "output": "[1,null,2,null,3,null,4,null,5,null,6]"
    },
    {
      "input": "root = []",
      "output": "[]"
    },
    {
      "input": "root = [0]",
      "output": "[0]"
    }
  ]
};

export default problem;
