const problem = {
  "id": 100,
  "title": "Same Tree",
  "slug": "same-tree",
  "difficulty": "Easy",
  "topics": [
    "dfs",
    "bfs"
  ],
  "statement": "Given the roots of two binary trees p and q, write a function to check if they are the same or not. Two binary trees are considered the same if they are structurally identical, and the nodes have the same value. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "p = [1,2,3], q = [1,2,3]",
      "output": "true"
    },
    {
      "input": "p = [1,2], q = [1,null,2]",
      "output": "false"
    },
    {
      "input": "p = [1,2,1], q = [1,1,2]",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "p = [1,2,3], q = [1,2,3]",
      "output": "true"
    },
    {
      "input": "p = [1,2], q = [1,null,2]",
      "output": "false"
    },
    {
      "input": "p = [1,2,1], q = [1,1,2]",
      "output": "false"
    }
  ]
};

export default problem;
