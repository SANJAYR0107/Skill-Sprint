const problem = {
  "id": 369,
  "title": "Delete Node in a BST",
  "slug": "delete-node-in-a-bst",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Given a root node reference of a BST and a key, delete the node with the given key in the BST. Return the root node reference (possibly updated) of the BST. Basically, the deletion can be divided into two stages: Example 1: Example 2: Example 3: Constraints: Follow up: Could you solve it with time complexity O(height of tree)?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [5,3,6,2,4,null,7], key = 3",
      "output": "[5,4,6,2,null,null,7]"
    },
    {
      "input": "root = [5,3,6,2,4,null,7], key = 0",
      "output": "[5,3,6,2,4,null,7]"
    },
    {
      "input": "root = [], key = 0",
      "output": "[]"
    }
  ],
  "testcases": [
    {
      "input": "root = [5,3,6,2,4,null,7], key = 3",
      "output": "[5,4,6,2,null,null,7]"
    },
    {
      "input": "root = [5,3,6,2,4,null,7], key = 0",
      "output": "[5,3,6,2,4,null,7]"
    },
    {
      "input": "root = [], key = 0",
      "output": "[]"
    }
  ]
};

export default problem;
