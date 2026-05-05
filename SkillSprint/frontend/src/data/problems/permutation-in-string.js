const problem = {
  "id": 464,
  "title": "Permutation in String",
  "slug": "permutation-in-string",
  "difficulty": "Medium",
  "topics": [
    "hash",
    "strings"
  ],
  "statement": "Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise. In other words, return true if one of s1's permutations is the substring of s2. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s1 = \"ab\", s2 = \"eidbaooo\"",
      "output": "true"
    },
    {
      "input": "s1 = \"ab\", s2 = \"eidboaoo\"",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "s1 = \"ab\", s2 = \"eidbaooo\"",
      "output": "true"
    },
    {
      "input": "s1 = \"ab\", s2 = \"eidboaoo\"",
      "output": "false"
    }
  ]
};

export default problem;
