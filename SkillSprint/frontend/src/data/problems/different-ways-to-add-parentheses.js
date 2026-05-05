const problem = {
  "id": 233,
  "title": "Different Ways to Add Parentheses",
  "slug": "different-ways-to-add-parentheses",
  "difficulty": "Medium",
  "topics": [
    "math",
    "strings",
    "dp"
  ],
  "statement": "Given a string expression of numbers and operators, return all possible results from computing all the different possible ways to group numbers and operators. You may return the answer in any order. The test cases are generated such that the output values fit in a 32-bit integer and the number of different results does not exceed 104. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "expression = \"2-1-1\"",
      "output": "[0,2]"
    },
    {
      "input": "expression = \"2*3-4*5\"",
      "output": "[-34,-14,-10,-10,10]"
    }
  ],
  "testcases": [
    {
      "input": "expression = \"2-1-1\"",
      "output": "[0,2]"
    },
    {
      "input": "expression = \"2*3-4*5\"",
      "output": "[-34,-14,-10,-10,10]"
    }
  ]
};

export default problem;
