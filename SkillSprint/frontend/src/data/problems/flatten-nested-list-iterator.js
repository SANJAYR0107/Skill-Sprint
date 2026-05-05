const problem = {
  "id": 286,
  "title": "Flatten Nested List Iterator",
  "slug": "flatten-nested-list-iterator",
  "difficulty": "Medium",
  "topics": [
    "dfs"
  ],
  "statement": "You are given a nested list of integers nestedList. Each element is either an integer or a list whose elements may also be integers or other lists. Implement an iterator to flatten it. Implement the NestedIterator class: Your code will be tested with the following pseudocode: If res matches the expected flattened list, then your code will be judged as correct. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nestedList = [[1,1],2,[1,1]]",
      "output": "[1,1,2,1,1]"
    },
    {
      "input": "nestedList = [1,[4,[6]]]",
      "output": "[1,4,6]"
    }
  ],
  "testcases": [
    {
      "input": "nestedList = [[1,1],2,[1,1]]",
      "output": "[1,1,2,1,1]"
    },
    {
      "input": "nestedList = [1,[4,[6]]]",
      "output": "[1,4,6]"
    }
  ]
};

export default problem;
