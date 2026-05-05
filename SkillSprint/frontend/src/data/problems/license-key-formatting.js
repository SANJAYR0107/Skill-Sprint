const problem = {
  "id": 398,
  "title": "License Key Formatting",
  "slug": "license-key-formatting",
  "difficulty": "Easy",
  "topics": [
    "strings"
  ],
  "statement": "You are given a license key represented as a string s that consists of only alphanumeric characters and dashes. The string is separated into n + 1 groups by n dashes. You are also given an integer k. We want to reformat the string s such that each group contains exactly k characters, except for the first group, which could be shorter than k but still must contain at least one character. Furthermore, there must be a dash inserted between two groups, and you should convert all lowercase letters to uppercase. Return the reformatted license key. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"5F3Z-2e-9-w\", k = 4",
      "output": "\"5F3Z-2E9W\""
    },
    {
      "input": "s = \"2-5g-3-J\", k = 2",
      "output": "\"2-5G-3J\""
    }
  ],
  "testcases": [
    {
      "input": "s = \"5F3Z-2e-9-w\", k = 4",
      "output": "\"5F3Z-2E9W\""
    },
    {
      "input": "s = \"2-5g-3-J\", k = 2",
      "output": "\"2-5G-3J\""
    }
  ]
};

export default problem;
