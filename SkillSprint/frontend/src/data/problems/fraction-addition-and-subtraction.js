const problem = {
  "id": 479,
  "title": "Fraction Addition and Subtraction",
  "slug": "fraction-addition-and-subtraction",
  "difficulty": "Medium",
  "topics": [
    "math",
    "strings"
  ],
  "statement": "Given a string expression representing an expression of fraction addition and subtraction, return the calculation result in string format. The final result should be an irreducible fraction. If your final result is an integer, change it to the format of a fraction that has a denominator 1. So in this case, 2 should be converted to 2/1. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "expression = \"-1/2+1/2\"",
      "output": "\"0/1\""
    },
    {
      "input": "expression = \"-1/2+1/2+1/3\"",
      "output": "\"1/3\""
    },
    {
      "input": "expression = \"1/3-1/2\"",
      "output": "\"-1/6\""
    }
  ],
  "testcases": [
    {
      "input": "expression = \"-1/2+1/2\"",
      "output": "\"0/1\""
    },
    {
      "input": "expression = \"-1/2+1/2+1/3\"",
      "output": "\"1/3\""
    },
    {
      "input": "expression = \"1/3-1/2\"",
      "output": "\"-1/6\""
    }
  ]
};

export default problem;
