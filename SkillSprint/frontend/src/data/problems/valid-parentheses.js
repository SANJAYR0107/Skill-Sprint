const problem = {
  "id": 20,
  "title": "Valid Parentheses",
  "slug": "valid-parentheses",
  "difficulty": "Easy",
  "topics": [
    "strings"
  ],
  "statement": "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if: Example 1: Example 2: Example 3: Example 4: Example 5: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"()\"",
      "output": "true"
    },
    {
      "input": "s = \"()[]{}\"",
      "output": "true"
    },
    {
      "input": "s = \"(]\"",
      "output": "false"
    },
    {
      "input": "s = \"([])\"",
      "output": "true"
    },
    {
      "input": "s = \"([)]\"",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "s = \"()\"",
      "output": "true"
    },
    {
      "input": "s = \"()[]{}\"",
      "output": "true"
    },
    {
      "input": "s = \"(]\"",
      "output": "false"
    },
    {
      "input": "s = \"([])\"",
      "output": "true"
    },
    {
      "input": "s = \"([)]\"",
      "output": "false"
    }
  ]
};

export default problem;
