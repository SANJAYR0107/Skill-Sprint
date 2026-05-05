const problem = {
  "id": 222,
  "title": "Kth Smallest Element in a BST",
  "slug": "kth-smallest-element-in-a-bst",
  "difficulty": "Medium",
  "topics": [
    "dfs"
  ],
  "statement": "Given the root of a binary search tree, and an integer k, return the kth smallest value (1-indexed) of all the values of the nodes in the tree. Example 1: Example 2: Constraints: Follow up: If the BST is modified often (i.e., we can do insert and delete operations) and you need to find the kth smallest frequently, how would you optimize?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [3,1,4,null,2], k = 1",
      "output": "1"
    },
    {
      "input": "root = [5,3,6,2,4,null,null,1], k = 3",
      "output": "3"
    }
  ],
  "testcases": [
    {
      "input": "root = [3,1,4,null,2], k = 1",
      "output": "1"
    },
    {
      "input": "root = [5,3,6,2,4,null,null,1], k = 3",
      "output": "3"
    }
  ]
};

export default problem;
