const problem = {
  "id": 141,
  "title": "Linked List Cycle",
  "slug": "linked-list-cycle",
  "difficulty": "Easy",
  "topics": [
    "hash"
  ],
  "statement": "Given head, the head of a linked list, determine if the linked list has a cycle in it. There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer. Internally, pos is used to denote the index of the node that tail's next pointer is connected to. Note that pos is not passed as a parameter. Return true if there is a cycle in the linked list. Otherwise, return false. Example 1: Example 2: Example 3: Constraints: Follow up: Can you solve it using O(1) (i.e. constant) memory?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "head = [3,2,0,-4], pos = 1",
      "output": "true"
    },
    {
      "input": "head = [1,2], pos = 0",
      "output": "true"
    },
    {
      "input": "head = [1], pos = -1",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "head = [3,2,0,-4], pos = 1",
      "output": "true"
    },
    {
      "input": "head = [1,2], pos = 0",
      "output": "true"
    },
    {
      "input": "head = [1], pos = -1",
      "output": "false"
    }
  ]
};

export default problem;
