const problem = {
  "id": 227,
  "title": "Lowest Common Ancestor of a Binary Search Tree",
  "slug": "lowest-common-ancestor-of-a-binary-search-tree",
  "difficulty": "Medium",
  "topics": [
    "dfs"
  ],
  "statement": "Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes in the BST. According to the definition of LCA on Wikipedia: “The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself).” Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8",
      "output": "6"
    },
    {
      "input": "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4",
      "output": "2"
    },
    {
      "input": "root = [2,1], p = 2, q = 1",
      "output": "2"
    }
  ],
  "testcases": [
    {
      "input": "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8",
      "output": "6"
    },
    {
      "input": "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4",
      "output": "2"
    },
    {
      "input": "root = [2,1], p = 2, q = 1",
      "output": "2"
    }
  ]
};

export default problem;
