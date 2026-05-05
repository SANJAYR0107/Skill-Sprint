const problem = {
  "id": 99,
  "title": "Recover Binary Search Tree",
  "slug": "recover-binary-search-tree",
  "difficulty": "Medium",
  "topics": [
    "dfs"
  ],
  "statement": "You are given the root of a binary search tree (BST), where the values of exactly two nodes of the tree were swapped by mistake. Recover the tree without changing its structure. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [1,3,null,null,2]",
      "output": "[3,1,null,null,2]"
    },
    {
      "input": "root = [3,1,4,null,null,2]",
      "output": "[2,1,4,null,null,3]"
    }
  ],
  "testcases": [
    {
      "input": "root = [1,3,null,null,2]",
      "output": "[3,1,null,null,2]"
    },
    {
      "input": "root = [3,1,4,null,null,2]",
      "output": "[2,1,4,null,null,3]"
    }
  ]
};

export default problem;
