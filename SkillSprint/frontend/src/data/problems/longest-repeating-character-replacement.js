const problem = {
  "id": 350,
  "title": "Longest Repeating Character Replacement",
  "slug": "longest-repeating-character-replacement",
  "difficulty": "Medium",
  "topics": [
    "hash",
    "strings"
  ],
  "statement": "You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times. Return the length of the longest substring containing the same letter you can get after performing the above operations. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"ABAB\", k = 2",
      "output": "4"
    },
    {
      "input": "s = \"AABABBA\", k = 1",
      "output": "4"
    }
  ],
  "testcases": [
    {
      "input": "s = \"ABAB\", k = 2",
      "output": "4"
    },
    {
      "input": "s = \"AABABBA\", k = 1",
      "output": "4"
    }
  ]
};

export default problem;
