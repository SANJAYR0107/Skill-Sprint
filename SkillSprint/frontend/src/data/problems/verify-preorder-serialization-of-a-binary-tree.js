const problem = {
  "id": 279,
  "title": "Verify Preorder Serialization of a Binary Tree",
  "slug": "verify-preorder-serialization-of-a-binary-tree",
  "difficulty": "Medium",
  "topics": [
    "strings"
  ],
  "statement": "One way to serialize a binary tree is to use preorder traversal. When we encounter a non-null node, we record the node's value. If it is a null node, we record using a sentinel value such as '#'. For example, the above binary tree can be serialized to the string \"9,3,4,#,#,1,#,#,2,#,6,#,#\", where '#' represents a null node. Given a string of comma-separated values preorder, return true if it is a correct preorder traversal serialization of a binary tree. It is guaranteed that each comma-separated value in the string must be either an integer or a character '#' representing null pointer. You may assume that the input format is always valid. Note: You are not allowed to reconstruct the tree. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "preorder = \"9,3,4,#,#,1,#,#,2,#,6,#,#\"",
      "output": "true"
    },
    {
      "input": "preorder = \"1,#\"",
      "output": "false"
    },
    {
      "input": "preorder = \"9,#,#,1\"",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "preorder = \"9,3,4,#,#,1,#,#,2,#,6,#,#\"",
      "output": "true"
    },
    {
      "input": "preorder = \"1,#\"",
      "output": "false"
    },
    {
      "input": "preorder = \"9,#,#,1\"",
      "output": "false"
    }
  ]
};

export default problem;
