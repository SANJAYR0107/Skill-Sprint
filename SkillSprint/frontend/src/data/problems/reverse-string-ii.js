const problem = {
  "id": 444,
  "title": "Reverse String II",
  "slug": "reverse-string-ii",
  "difficulty": "Easy",
  "topics": [
    "strings"
  ],
  "statement": "Given a string s and an integer k, reverse the first k characters for every 2k characters counting from the start of the string. If there are fewer than k characters left, reverse all of them. If there are less than 2k but greater than or equal to k characters, then reverse the first k characters and leave the other as original. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"abcdefg\", k = 2",
      "output": "\"bacdfeg\""
    },
    {
      "input": "s = \"abcd\", k = 2",
      "output": "\"bacd\""
    }
  ],
  "testcases": [
    {
      "input": "s = \"abcdefg\", k = 2",
      "output": "\"bacdfeg\""
    },
    {
      "input": "s = \"abcd\", k = 2",
      "output": "\"bacd\""
    }
  ]
};

export default problem;
