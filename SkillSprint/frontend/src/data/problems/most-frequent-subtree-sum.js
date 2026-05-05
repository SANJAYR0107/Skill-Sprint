const problem = {
  "id": 418,
  "title": "Most Frequent Subtree Sum",
  "slug": "most-frequent-subtree-sum",
  "difficulty": "Medium",
  "topics": [
    "hash",
    "dfs"
  ],
  "statement": "Given the root of a binary tree, return the most frequent subtree sum. If there is a tie, return all the values with the highest frequency in any order. The subtree sum of a node is defined as the sum of all the node values formed by the subtree rooted at that node (including the node itself). Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [5,2,-3]",
      "output": "[2,-3,4]"
    },
    {
      "input": "root = [5,2,-5]",
      "output": "[2]"
    }
  ],
  "testcases": [
    {
      "input": "root = [5,2,-3]",
      "output": "[2,-3,4]"
    },
    {
      "input": "root = [5,2,-5]",
      "output": "[2]"
    }
  ]
};

export default problem;
