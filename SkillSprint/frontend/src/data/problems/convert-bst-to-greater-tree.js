const problem = {
  "id": 441,
  "title": "Convert BST to Greater Tree",
  "slug": "convert-bst-to-greater-tree",
  "difficulty": "Medium",
  "topics": [
    "dfs"
  ],
  "statement": "Given the root of a Binary Search Tree (BST), convert it to a Greater Tree such that every key of the original BST is changed to the original key plus the sum of all keys greater than the original key in BST. As a reminder, a binary search tree is a tree that satisfies these constraints: Example 1: Example 2: Constraints: Note: This question is the same as 1038: https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [4,1,6,0,2,5,7,null,null,null,3,null,null,null,8]",
      "output": "[30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]"
    },
    {
      "input": "root = [0,null,1]",
      "output": "[1,null,1]"
    }
  ],
  "testcases": [
    {
      "input": "root = [4,1,6,0,2,5,7,null,null,null,3,null,null,null,8]",
      "output": "[30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]"
    },
    {
      "input": "root = [0,null,1]",
      "output": "[1,null,1]"
    }
  ]
};

export default problem;
