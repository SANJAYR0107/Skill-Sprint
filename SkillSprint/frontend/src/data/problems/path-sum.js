const problem = {
  "id": 112,
  "title": "Path Sum",
  "slug": "path-sum",
  "difficulty": "Easy",
  "topics": [
    "dfs",
    "bfs"
  ],
  "statement": "Given the root of a binary tree and an integer targetSum, return true if the tree has a root-to-leaf path such that adding up all the values along the path equals targetSum. A leaf is a node with no children. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22",
      "output": "true"
    },
    {
      "input": "root = [1,2,3], targetSum = 5",
      "output": "false"
    },
    {
      "input": "root = [], targetSum = 0",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22",
      "output": "true"
    },
    {
      "input": "root = [1,2,3], targetSum = 5",
      "output": "false"
    },
    {
      "input": "root = [], targetSum = 0",
      "output": "false"
    }
  ]
};

export default problem;
