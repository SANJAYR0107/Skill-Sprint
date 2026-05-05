const problem = {
  "id": 138,
  "title": "Copy List with Random Pointer",
  "slug": "copy-list-with-random-pointer",
  "difficulty": "Medium",
  "topics": [
    "hash"
  ],
  "statement": "A linked list of length n is given such that each node contains an additional random pointer, which could point to any node in the list, or null. Construct a deep copy of the list. The deep copy should consist of exactly n brand new nodes, where each new node has its value set to the value of its corresponding original node. Both the next and random pointer of the new nodes should point to new nodes in the copied list such that the pointers in the original list and copied list represent the same list state. None of the pointers in the new list should point to nodes in the original list. For example, if there are two nodes X and Y in the original list, where X.random --> Y, then for the corresponding two nodes x and y in the copied list, x.random --> y. Return the head of the copied linked list. The linked list is represented in the input/output as a list of n nodes. Each node is represented as a pair of [val, random_index] where: Your code will only be given the head of the original linked list. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "head = [[7,null],[13,0],[11,4],[10,2],[1,0]]",
      "output": "[[7,null],[13,0],[11,4],[10,2],[1,0]]"
    },
    {
      "input": "head = [[1,1],[2,1]]",
      "output": "[[1,1],[2,1]]"
    },
    {
      "input": "head = [[3,null],[3,0],[3,null]]",
      "output": "[[3,null],[3,0],[3,null]]"
    }
  ],
  "testcases": [
    {
      "input": "head = [[7,null],[13,0],[11,4],[10,2],[1,0]]",
      "output": "[[7,null],[13,0],[11,4],[10,2],[1,0]]"
    },
    {
      "input": "head = [[1,1],[2,1]]",
      "output": "[[1,1],[2,1]]"
    },
    {
      "input": "head = [[3,null],[3,0],[3,null]]",
      "output": "[[3,null],[3,0],[3,null]]"
    }
  ]
};

export default problem;
