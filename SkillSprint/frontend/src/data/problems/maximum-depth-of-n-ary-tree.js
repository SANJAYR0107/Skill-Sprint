const problem = {
  "id": 457,
  "title": "Maximum Depth of N-ary Tree",
  "slug": "maximum-depth-of-n-ary-tree",
  "difficulty": "Easy",
  "topics": [
    "dfs",
    "bfs"
  ],
  "statement": "Given a n-ary tree, find its maximum depth. The maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node. Nary-Tree input serialization is represented in their level order traversal, each group of children is separated by the null value (See examples). Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [1,null,3,2,4,null,5,6]",
      "output": "3"
    },
    {
      "input": "root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]",
      "output": "5"
    }
  ],
  "testcases": [
    {
      "input": "root = [1,null,3,2,4,null,5,6]",
      "output": "3"
    },
    {
      "input": "root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]",
      "output": "5"
    }
  ]
};

export default problem;
