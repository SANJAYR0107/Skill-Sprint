const problem = {
  "id": 10,
  "title": "Regular Expression Matching",
  "slug": "regular-expression-matching",
  "difficulty": "Hard",
  "topics": [
    "strings",
    "dp"
  ],
  "statement": "Given an input string s and a pattern p, implement regular expression matching with support for '.' and '*' where: The matching should cover the entire input string (not partial). Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"aa\", p = \"a\"",
      "output": "false"
    },
    {
      "input": "s = \"aa\", p = \"a*\"",
      "output": "true"
    },
    {
      "input": "s = \"ab\", p = \".*\"",
      "output": "true"
    }
  ],
  "testcases": [
    {
      "input": "s = \"aa\", p = \"a\"",
      "output": "false"
    },
    {
      "input": "s = \"aa\", p = \"a*\"",
      "output": "true"
    },
    {
      "input": "s = \"ab\", p = \".*\"",
      "output": "true"
    }
  ]
};

export default problem;
