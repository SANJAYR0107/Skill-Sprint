const problem = {
  "id": 352,
  "title": "N-ary Tree Level Order Traversal",
  "slug": "n-ary-tree-level-order-traversal",
  "difficulty": "Medium",
  "topics": [
    "bfs"
  ],
  "statement": "Given an n-ary tree, return the level order traversal of its nodes' values. Nary-Tree input serialization is represented in their level order traversal, each group of children is separated by the null value (See examples). Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [1,null,3,2,4,null,5,6]",
      "output": "[[1],[3,2,4],[5,6]]"
    },
    {
      "input": "root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]",
      "output": "[[1],[2,3,4,5],[6,7,8,9,10],[11,12,13],[14]]"
    }
  ],
  "testcases": [
    {
      "input": "root = [1,null,3,2,4,null,5,6]",
      "output": "[[1],[3,2,4],[5,6]]"
    },
    {
      "input": "root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]",
      "output": "[[1],[2,3,4,5],[6,7,8,9,10],[11,12,13],[14]]"
    }
  ]
};

export default problem;
