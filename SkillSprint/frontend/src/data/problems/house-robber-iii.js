const problem = {
  "id": 284,
  "title": "House Robber III",
  "slug": "house-robber-iii",
  "difficulty": "Medium",
  "topics": [
    "dp",
    "dfs"
  ],
  "statement": "The thief has found himself a new place for his thievery again. There is only one entrance to this area, called root. Besides the root, each house has one and only one parent house. After a tour, the smart thief realized that all houses in this place form a binary tree. It will automatically contact the police if two directly-linked houses were broken into on the same night. Given the root of the binary tree, return the maximum amount of money the thief can rob without alerting the police. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [3,2,3,null,3,null,1]",
      "output": "7"
    },
    {
      "input": "root = [3,4,5,1,3,null,1]",
      "output": "9"
    }
  ],
  "testcases": [
    {
      "input": "root = [3,2,3,null,3,null,1]",
      "output": "7"
    },
    {
      "input": "root = [3,4,5,1,3,null,1]",
      "output": "9"
    }
  ]
};

export default problem;
