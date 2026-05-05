const problem = {
  "id": 235,
  "title": "Binary Tree Paths",
  "slug": "binary-tree-paths",
  "difficulty": "Easy",
  "topics": [
    "strings",
    "dfs"
  ],
  "statement": "Given the root of a binary tree, return all root-to-leaf paths in any order. A leaf is a node with no children. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [1,2,3,null,5]",
      "output": "[\"1->2->5\",\"1->3\"]"
    },
    {
      "input": "root = [1]",
      "output": "[\"1\"]"
    }
  ],
  "testcases": [
    {
      "input": "root = [1,2,3,null,5]",
      "output": "[\"1->2->5\",\"1->3\"]"
    },
    {
      "input": "root = [1]",
      "output": "[\"1\"]"
    }
  ]
};

export default problem;
