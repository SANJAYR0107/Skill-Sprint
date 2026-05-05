const problem = {
  "id": 195,
  "title": "Remove Linked List Elements",
  "slug": "remove-linked-list-elements",
  "difficulty": "Easy",
  "topics": [
    "arrays"
  ],
  "statement": "Given the head of a linked list and an integer val, remove all the nodes of the linked list that has Node.val == val, and return the new head. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "head = [1,2,6,3,4,5,6], val = 6",
      "output": "[1,2,3,4,5]"
    },
    {
      "input": "head = [], val = 1",
      "output": "[]"
    },
    {
      "input": "head = [7,7,7,7], val = 7",
      "output": "[]"
    }
  ],
  "testcases": [
    {
      "input": "head = [1,2,6,3,4,5,6], val = 6",
      "output": "[1,2,3,4,5]"
    },
    {
      "input": "head = [], val = 1",
      "output": "[]"
    },
    {
      "input": "head = [7,7,7,7], val = 7",
      "output": "[]"
    }
  ]
};

export default problem;
