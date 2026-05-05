const problem = {
  "id": 358,
  "title": "Path Sum III",
  "slug": "path-sum-iii",
  "difficulty": "Medium",
  "topics": [
    "dfs"
  ],
  "statement": "Given the root of a binary tree and an integer targetSum, return the number of paths where the sum of the values along the path equals targetSum. The path does not need to start or end at the root or a leaf, but it must go downwards (i.e., traveling only from parent nodes to child nodes). Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8",
      "output": "3"
    },
    {
      "input": "root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22",
      "output": "3"
    }
  ],
  "testcases": [
    {
      "input": "root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8",
      "output": "3"
    },
    {
      "input": "root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22",
      "output": "3"
    }
  ]
};

export default problem;
