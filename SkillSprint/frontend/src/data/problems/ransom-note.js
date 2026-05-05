const problem = {
  "id": 313,
  "title": "Ransom Note",
  "slug": "ransom-note",
  "difficulty": "Easy",
  "topics": [
    "hash",
    "strings"
  ],
  "statement": "Given two strings ransomNote and magazine, return true if ransomNote can be constructed by using the letters from magazine and false otherwise. Each letter in magazine can only be used once in ransomNote. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "ransomNote = \"a\", magazine = \"b\"",
      "output": "false"
    },
    {
      "input": "ransomNote = \"aa\", magazine = \"ab\"",
      "output": "false"
    },
    {
      "input": "ransomNote = \"aa\", magazine = \"aab\"",
      "output": "true"
    }
  ],
  "testcases": [
    {
      "input": "ransomNote = \"a\", magazine = \"b\"",
      "output": "false"
    },
    {
      "input": "ransomNote = \"aa\", magazine = \"ab\"",
      "output": "false"
    },
    {
      "input": "ransomNote = \"aa\", magazine = \"aab\"",
      "output": "true"
    }
  ]
};

export default problem;
