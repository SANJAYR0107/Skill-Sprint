const problem = {
  "id": 129,
  "title": "Sum Root to Leaf Numbers",
  "slug": "sum-root-to-leaf-numbers",
  "difficulty": "Medium",
  "topics": [
    "dfs"
  ],
  "statement": "You are given the root of a binary tree containing digits from 0 to 9 only. Each root-to-leaf path in the tree represents a number. Return the total sum of all root-to-leaf numbers. Test cases are generated so that the answer will fit in a 32-bit integer. A leaf node is a node with no children. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "root = [1,2,3]",
      "output": "25"
    },
    {
      "input": "root = [4,9,0,5,1]",
      "output": "1026"
    }
  ],
  "testcases": [
    {
      "input": "root = [1,2,3]",
      "output": "25"
    },
    {
      "input": "root = [4,9,0,5,1]",
      "output": "1026"
    }
  ]
};

export default problem;
