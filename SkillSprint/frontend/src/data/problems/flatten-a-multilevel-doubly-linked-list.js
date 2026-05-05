const problem = {
  "id": 353,
  "title": "Flatten a Multilevel Doubly Linked List",
  "slug": "flatten-a-multilevel-doubly-linked-list",
  "difficulty": "Medium",
  "topics": [
    "dfs"
  ],
  "statement": "You are given a doubly linked list, which contains nodes that have a next pointer, a previous pointer, and an additional child pointer. This child pointer may or may not point to a separate doubly linked list, also containing these special nodes. These child lists may have one or more children of their own, and so on, to produce a multilevel data structure as shown in the example below. Given the head of the first level of the list, flatten the list so that all the nodes appear in a single-level, doubly linked list. Let curr be a node with a child list. The nodes in the child list should appear after curr and before curr.next in the flattened list. Return the head of the flattened list. The nodes in the list must have all of their child pointers set to null. Example 1: Example 2: Example 3: Constraints: How the multilevel linked list is represented in test cases: We use the multilevel linked list from Example 1 above: The serialization of each level is as follows: To serialize all levels together, we will add nulls in each level to signify no node connects to the upper node of the previous level. The serialization becomes: Merging the serialization of each level and removing trailing nulls we obtain:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "head = [1,2,3,4,5,6,null,null,null,7,8,9,10,null,null,11,12]",
      "output": "[1,2,3,7,8,11,12,9,10,4,5,6]"
    },
    {
      "input": "head = [1,2,null,3]",
      "output": "[1,3,2]"
    },
    {
      "input": "head = []",
      "output": "[]"
    }
  ],
  "testcases": [
    {
      "input": "head = [1,2,3,4,5,6,null,null,null,7,8,9,10,null,null,11,12]",
      "output": "[1,2,3,7,8,11,12,9,10,4,5,6]"
    },
    {
      "input": "head = [1,2,null,3]",
      "output": "[1,3,2]"
    },
    {
      "input": "head = []",
      "output": "[]"
    }
  ]
};

export default problem;
