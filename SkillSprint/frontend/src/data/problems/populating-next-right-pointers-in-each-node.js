const problem = {
  "id": 116,
  "title": "Populating Next Right Pointers in Each Node",
  "slug": "populating-next-right-pointers-in-each-node",
  "difficulty": "Medium",
  "topics": [
    "dfs",
    "bfs"
  ],
  "statement": "You are given a perfect binary tree where all leaves are on the same level, and every parent has two children. The binary tree has the following definition: Populate each next pointer to point to its next right node. If there is no next right node, the next pointer should be set to NULL. Initially, all next pointers are set to NULL. Example 1: Example 2: Constraints: Follow-up:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [1,2,3,4,5,6,7]",
      "output": "[1,#,2,3,#,4,5,6,7,#]"
    },
    {
      "input": "root = []",
      "output": "[]"
    }
  ],
  "testcases": [
    {
      "input": "root = [1,2,3,4,5,6,7]",
      "output": "[1,#,2,3,#,4,5,6,7,#]"
    },
    {
      "input": "root = []",
      "output": "[]"
    }
  ]
};

export default problem;
