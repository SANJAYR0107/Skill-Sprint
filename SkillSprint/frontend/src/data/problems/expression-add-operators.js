const problem = {
  "id": 247,
  "title": "Expression Add Operators",
  "slug": "expression-add-operators",
  "difficulty": "Hard",
  "topics": [
    "math",
    "strings"
  ],
  "statement": "Given a string num that contains only digits and an integer target, return all possibilities to insert the binary operators '+', '-', and/or '*' between the digits of num so that the resultant expression evaluates to the target value. Note that operands in the returned expressions should not contain leading zeros. Note that a number can contain multiple digits. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "num = \"123\", target = 6",
      "output": "[\"1*2*3\",\"1+2+3\"]"
    },
    {
      "input": "num = \"232\", target = 8",
      "output": "[\"2*3+2\",\"2+3*2\"]"
    },
    {
      "input": "num = \"3456237490\", target = 9191",
      "output": "[]"
    }
  ],
  "testcases": [
    {
      "input": "num = \"123\", target = 6",
      "output": "[\"1*2*3\",\"1+2+3\"]"
    },
    {
      "input": "num = \"232\", target = 8",
      "output": "[\"2*3+2\",\"2+3*2\"]"
    },
    {
      "input": "num = \"3456237490\", target = 9191",
      "output": "[]"
    }
  ]
};

export default problem;
