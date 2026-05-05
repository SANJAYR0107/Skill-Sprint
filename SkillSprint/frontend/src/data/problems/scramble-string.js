const problem = {
  "id": 87,
  "title": "Scramble String",
  "slug": "scramble-string",
  "difficulty": "Hard",
  "topics": [
    "strings",
    "dp"
  ],
  "statement": "We can scramble a string s to get a string t using the following algorithm: Given two strings s1 and s2 of the same length, return true if s2 is a scrambled string of s1, otherwise, return false. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s1 = \"great\", s2 = \"rgeat\"",
      "output": "true"
    },
    {
      "input": "s1 = \"abcde\", s2 = \"caebd\"",
      "output": "false"
    },
    {
      "input": "s1 = \"a\", s2 = \"a\"",
      "output": "true"
    }
  ],
  "testcases": [
    {
      "input": "s1 = \"great\", s2 = \"rgeat\"",
      "output": "true"
    },
    {
      "input": "s1 = \"abcde\", s2 = \"caebd\"",
      "output": "false"
    },
    {
      "input": "s1 = \"a\", s2 = \"a\"",
      "output": "true"
    }
  ]
};

export default problem;
