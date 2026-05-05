const problem = {
  "id": 17,
  "title": "Letter Combinations of a Phone Number",
  "slug": "letter-combinations-of-a-phone-number",
  "difficulty": "Medium",
  "topics": [
    "hash",
    "strings"
  ],
  "statement": "Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent. Return the answer in any order. A mapping of digits to letters (just like on the telephone buttons) is given below. Note that 1 does not map to any letters. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "digits = \"23\"",
      "output": "[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]"
    },
    {
      "input": "digits = \"\"",
      "output": "[]"
    },
    {
      "input": "digits = \"2\"",
      "output": "[\"a\",\"b\",\"c\"]"
    }
  ],
  "testcases": [
    {
      "input": "digits = \"23\"",
      "output": "[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]"
    },
    {
      "input": "digits = \"\"",
      "output": "[]"
    },
    {
      "input": "digits = \"2\"",
      "output": "[\"a\",\"b\",\"c\"]"
    }
  ]
};

export default problem;
