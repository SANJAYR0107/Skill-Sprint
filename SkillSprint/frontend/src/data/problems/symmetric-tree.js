const problem = {
  "id": 101,
  "title": "Symmetric Tree",
  "slug": "symmetric-tree",
  "difficulty": "Easy",
  "topics": [
    "dfs",
    "bfs"
  ],
  "statement": "Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center). Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [1,2,2,3,4,4,3]",
      "output": "true"
    },
    {
      "input": "root = [1,2,2,null,3,null,3]",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "root = [1,2,2,3,4,4,3]",
      "output": "true"
    },
    {
      "input": "root = [1,2,2,null,3,null,3]",
      "output": "false"
    }
  ]
};

export default problem;
