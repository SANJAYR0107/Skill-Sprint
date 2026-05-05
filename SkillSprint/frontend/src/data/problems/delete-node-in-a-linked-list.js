const problem = {
  "id": 229,
  "title": "Delete Node in a Linked List",
  "slug": "delete-node-in-a-linked-list",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "There is a singly-linked list head and we want to delete a node node in it. You are given the node to be deleted node. You will not be given access to the first node of head. All the values of the linked list are unique, and it is guaranteed that the given node node is not the last node in the linked list. Delete the given node. Note that by deleting the node, we do not mean removing it from memory. We mean: Custom testing: Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "head = [4,5,1,9], node = 5",
      "output": "[4,1,9]"
    },
    {
      "input": "head = [4,5,1,9], node = 1",
      "output": "[4,5,9]"
    }
  ],
  "testcases": [
    {
      "input": "head = [4,5,1,9], node = 5",
      "output": "[4,1,9]"
    },
    {
      "input": "head = [4,5,1,9], node = 1",
      "output": "[4,5,9]"
    }
  ]
};

export default problem;
