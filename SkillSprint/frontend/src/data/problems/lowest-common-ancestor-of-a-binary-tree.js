const problem = {
  "id": 228,
  "title": "Lowest Common Ancestor of a Binary Tree",
  "slug": "lowest-common-ancestor-of-a-binary-tree",
  "difficulty": "Medium",
  "topics": [
    "dfs"
  ],
  "statement": "Given a binary tree, find the lowest common ancestor (LCA) of two given nodes in the tree. According to the definition of LCA on Wikipedia: “The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself).” Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1",
      "output": "3"
    },
    {
      "input": "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4",
      "output": "5"
    },
    {
      "input": "root = [1,2], p = 1, q = 2",
      "output": "1"
    }
  ],
  "testcases": [
    {
      "input": "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1",
      "output": "3"
    },
    {
      "input": "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4",
      "output": "5"
    },
    {
      "input": "root = [1,2], p = 1, q = 2",
      "output": "1"
    }
  ]
};

export default problem;
