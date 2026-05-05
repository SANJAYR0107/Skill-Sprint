const problem = {
  "id": 477,
  "title": "N-ary Tree Postorder Traversal",
  "slug": "n-ary-tree-postorder-traversal",
  "difficulty": "Easy",
  "topics": [
    "dfs"
  ],
  "statement": "Given the root of an n-ary tree, return the postorder traversal of its nodes' values. Nary-Tree input serialization is represented in their level order traversal. Each group of children is separated by the null value (See examples) Example 1: Example 2: Constraints: Follow up: Recursive solution is trivial, could you do it iteratively?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [1,null,3,2,4,null,5,6]",
      "output": "[5,6,3,2,4,1]"
    },
    {
      "input": "root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]",
      "output": "[2,6,14,11,7,3,12,8,4,13,9,10,5,1]"
    }
  ],
  "testcases": [
    {
      "input": "root = [1,null,3,2,4,null,5,6]",
      "output": "[5,6,3,2,4,1]"
    },
    {
      "input": "root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]",
      "output": "[2,6,14,11,7,3,12,8,4,13,9,10,5,1]"
    }
  ]
};

export default problem;
