const problem = {
  "id": 322,
  "title": "Is Subsequence",
  "slug": "is-subsequence",
  "difficulty": "Easy",
  "topics": [
    "strings",
    "dp"
  ],
  "statement": "Given two strings s and t, return true if s is a subsequence of t, or false otherwise. A subsequence of a string is a new string that is formed from the original string by deleting some (can be none) of the characters without disturbing the relative positions of the remaining characters. (i.e., \"ace\" is a subsequence of \"abcde\" while \"aec\" is not). Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"abc\", t = \"ahbgdc\"",
      "output": "true"
    },
    {
      "input": "s = \"axc\", t = \"ahbgdc\"",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "s = \"abc\", t = \"ahbgdc\"",
      "output": "true"
    },
    {
      "input": "s = \"axc\", t = \"ahbgdc\"",
      "output": "false"
    }
  ]
};

export default problem;
