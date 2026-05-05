const problem = {
  "id": 76,
  "title": "Minimum Window Substring",
  "slug": "minimum-window-substring",
  "difficulty": "Hard",
  "topics": [
    "hash",
    "strings"
  ],
  "statement": "Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return the empty string \"\". The testcases will be generated such that the answer is unique. Example 1: Example 2: Example 3: Constraints: Follow up: Could you find an algorithm that runs in O(m + n) time?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"ADOBECODEBANC\", t = \"ABC\"",
      "output": "\"BANC\""
    },
    {
      "input": "s = \"a\", t = \"a\"",
      "output": "\"a\""
    },
    {
      "input": "s = \"a\", t = \"aa\"",
      "output": "\"\""
    }
  ],
  "testcases": [
    {
      "input": "s = \"ADOBECODEBANC\", t = \"ABC\"",
      "output": "\"BANC\""
    },
    {
      "input": "s = \"a\", t = \"a\"",
      "output": "\"a\""
    },
    {
      "input": "s = \"a\", t = \"aa\"",
      "output": "\"\""
    }
  ]
};

export default problem;
