const problem = {
  "id": 429,
  "title": "Longest Uncommon Subsequence I",
  "slug": "longest-uncommon-subsequence-i",
  "difficulty": "Easy",
  "topics": [
    "strings"
  ],
  "statement": "Given two strings a and b, return the length of the longest uncommon subsequence between a and b. If no such uncommon subsequence exists, return -1. An uncommon subsequence between two strings is a string that is a subsequence of exactly one of them. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "a = \"aba\", b = \"cdc\"",
      "output": "3"
    },
    {
      "input": "a = \"aaa\", b = \"bbb\"",
      "output": "3"
    },
    {
      "input": "a = \"aaa\", b = \"aaa\"",
      "output": "-1"
    }
  ],
  "testcases": [
    {
      "input": "a = \"aba\", b = \"cdc\"",
      "output": "3"
    },
    {
      "input": "a = \"aaa\", b = \"bbb\"",
      "output": "3"
    },
    {
      "input": "a = \"aaa\", b = \"aaa\"",
      "output": "-1"
    }
  ]
};

export default problem;
