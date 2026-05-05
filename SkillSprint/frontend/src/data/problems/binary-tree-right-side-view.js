const problem = {
  "id": 191,
  "title": "Binary Tree Right Side View",
  "slug": "binary-tree-right-side-view",
  "difficulty": "Medium",
  "topics": [
    "dfs",
    "bfs"
  ],
  "statement": "Given the root of a binary tree, imagine yourself standing on the right side of it, return the values of the nodes you can see ordered from top to bottom. Example 1: Example 2: Example 3: Example 4: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [1,2,3,null,5,null,4]",
      "output": "[1,3,4]"
    },
    {
      "input": "root = [1,2,3,4,null,null,null,5]",
      "output": "[1,3,4,5]"
    },
    {
      "input": "root = [1,null,3]",
      "output": "[1,3]"
    },
    {
      "input": "root = []",
      "output": "[]"
    }
  ],
  "testcases": [
    {
      "input": "root = [1,2,3,null,5,null,4]",
      "output": "[1,3,4]"
    },
    {
      "input": "root = [1,2,3,4,null,null,null,5]",
      "output": "[1,3,4,5]"
    },
    {
      "input": "root = [1,null,3]",
      "output": "[1,3]"
    },
    {
      "input": "root = []",
      "output": "[]"
    }
  ]
};

export default problem;
