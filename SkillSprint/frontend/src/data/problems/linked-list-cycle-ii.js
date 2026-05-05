const problem = {
  "id": 142,
  "title": "Linked List Cycle II",
  "slug": "linked-list-cycle-ii",
  "difficulty": "Medium",
  "topics": [
    "hash"
  ],
  "statement": "Given the head of a linked list, return the node where the cycle begins. If there is no cycle, return null. There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer. Internally, pos is used to denote the index of the node that tail's next pointer is connected to (0-indexed). It is -1 if there is no cycle. Note that pos is not passed as a parameter. Do not modify the linked list. Example 1: Example 2: Example 3: Constraints: Follow up: Can you solve it using O(1) (i.e. constant) memory?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "head = [3,2,0,-4], pos = 1",
      "output": "tail connects to node index 1"
    },
    {
      "input": "head = [1,2], pos = 0",
      "output": "tail connects to node index 0"
    },
    {
      "input": "head = [1], pos = -1",
      "output": "no cycle"
    }
  ],
  "testcases": [
    {
      "input": "head = [3,2,0,-4], pos = 1",
      "output": "tail connects to node index 1"
    },
    {
      "input": "head = [1,2], pos = 0",
      "output": "tail connects to node index 0"
    },
    {
      "input": "head = [1], pos = -1",
      "output": "no cycle"
    }
  ]
};

export default problem;
