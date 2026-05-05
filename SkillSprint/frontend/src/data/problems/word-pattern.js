const problem = {
  "id": 252,
  "title": "Word Pattern",
  "slug": "word-pattern",
  "difficulty": "Easy",
  "topics": [
    "hash",
    "strings"
  ],
  "statement": "Given a pattern and a string s, find if s follows the same pattern. Here follow means a full match, such that there is a bijection between a letter in pattern and a non-empty word in s. Specifically: Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "pattern = \"abba\", s = \"dog cat cat dog\"",
      "output": "true"
    },
    {
      "input": "pattern = \"abba\", s = \"dog cat cat fish\"",
      "output": "false"
    },
    {
      "input": "pattern = \"aaaa\", s = \"dog cat cat dog\"",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "pattern = \"abba\", s = \"dog cat cat dog\"",
      "output": "true"
    },
    {
      "input": "pattern = \"abba\", s = \"dog cat cat fish\"",
      "output": "false"
    },
    {
      "input": "pattern = \"aaaa\", s = \"dog cat cat dog\"",
      "output": "false"
    }
  ]
};

export default problem;
