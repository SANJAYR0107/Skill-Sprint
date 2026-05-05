const problem = {
  "id": 411,
  "title": "Keyboard Row",
  "slug": "keyboard-row",
  "difficulty": "Easy",
  "topics": [
    "arrays",
    "hash",
    "strings"
  ],
  "statement": "Given an array of strings words, return the words that can be typed using letters of the alphabet on only one row of American keyboard like the image below. Note that the strings are case-insensitive, both lowercased and uppercased of the same letter are treated as if they are at the same row. In the American keyboard: Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "words = [\"Hello\",\"Alaska\",\"Dad\",\"Peace\"]",
      "output": "[\"Alaska\",\"Dad\"]"
    },
    {
      "input": "words = [\"omk\"]",
      "output": "[]"
    },
    {
      "input": "words = [\"adsdf\",\"sfd\"]",
      "output": "[\"adsdf\",\"sfd\"]"
    }
  ],
  "testcases": [
    {
      "input": "words = [\"Hello\",\"Alaska\",\"Dad\",\"Peace\"]",
      "output": "[\"Alaska\",\"Dad\"]"
    },
    {
      "input": "words = [\"omk\"]",
      "output": "[]"
    },
    {
      "input": "words = [\"adsdf\",\"sfd\"]",
      "output": "[\"adsdf\",\"sfd\"]"
    }
  ]
};

export default problem;
