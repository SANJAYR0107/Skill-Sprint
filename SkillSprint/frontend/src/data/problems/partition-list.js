const problem = {
  "id": 86,
  "title": "Partition List",
  "slug": "partition-list",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Given the head of a linked list and a value x, partition it such that all nodes less than x come before nodes greater than or equal to x. You should preserve the original relative order of the nodes in each of the two partitions. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "head = [1,4,3,2,5,2], x = 3",
      "output": "[1,2,2,4,3,5]"
    },
    {
      "input": "head = [2,1], x = 2",
      "output": "[1,2]"
    }
  ],
  "testcases": [
    {
      "input": "head = [1,4,3,2,5,2], x = 3",
      "output": "[1,2,2,4,3,5]"
    },
    {
      "input": "head = [2,1], x = 2",
      "output": "[1,2]"
    }
  ]
};

export default problem;
