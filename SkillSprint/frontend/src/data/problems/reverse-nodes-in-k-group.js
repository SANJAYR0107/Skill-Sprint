const problem = {
  "id": 25,
  "title": "Reverse Nodes in k-Group",
  "slug": "reverse-nodes-in-k-group",
  "difficulty": "Hard",
  "topics": [
    "arrays"
  ],
  "statement": "Given the head of a linked list, reverse the nodes of the list k at a time, and return the modified list. k is a positive integer and is less than or equal to the length of the linked list. If the number of nodes is not a multiple of k then left-out nodes, in the end, should remain as it is. You may not alter the values in the list's nodes, only nodes themselves may be changed. Example 1: Example 2: Constraints: Follow-up: Can you solve the problem in O(1) extra memory space?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "head = [1,2,3,4,5], k = 2",
      "output": "[2,1,4,3,5]"
    },
    {
      "input": "head = [1,2,3,4,5], k = 3",
      "output": "[3,2,1,4,5]"
    }
  ],
  "testcases": [
    {
      "input": "head = [1,2,3,4,5], k = 2",
      "output": "[2,1,4,3,5]"
    },
    {
      "input": "head = [1,2,3,4,5], k = 3",
      "output": "[3,2,1,4,5]"
    }
  ]
};

export default problem;
