const problem = {
  "id": 261,
  "title": "Additive Number",
  "slug": "additive-number",
  "difficulty": "Medium",
  "topics": [
    "strings"
  ],
  "statement": "An additive number is a string whose digits can form an additive sequence. A valid additive sequence should contain at least three numbers. Except for the first two numbers, each subsequent number in the sequence must be the sum of the preceding two. Given a string containing only digits, return true if it is an additive number or false otherwise. Note: Numbers in the additive sequence cannot have leading zeros, so sequence 1, 2, 03 or 1, 02, 3 is invalid. Example 1: Example 2: Constraints: Follow up: How would you handle overflow for very large input integers?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "\"112358\"",
      "output": "true"
    },
    {
      "input": "\"199100199\"",
      "output": "true"
    }
  ],
  "testcases": [
    {
      "input": "\"112358\"",
      "output": "true"
    },
    {
      "input": "\"199100199\"",
      "output": "true"
    }
  ]
};

export default problem;
