const problem = {
  "id": 44,
  "title": "Wildcard Matching",
  "slug": "wildcard-matching",
  "difficulty": "Hard",
  "topics": [
    "strings",
    "dp",
    "greedy"
  ],
  "statement": "Given an input string (s) and a pattern (p), implement wildcard pattern matching with support for '?' and '*' where: The matching should cover the entire input string (not partial). Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"aa\", p = \"a\"",
      "output": "false"
    },
    {
      "input": "s = \"aa\", p = \"*\"",
      "output": "true"
    },
    {
      "input": "s = \"cb\", p = \"?a\"",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "s = \"aa\", p = \"a\"",
      "output": "false"
    },
    {
      "input": "s = \"aa\", p = \"*\"",
      "output": "true"
    },
    {
      "input": "s = \"cb\", p = \"?a\"",
      "output": "false"
    }
  ]
};

export default problem;
