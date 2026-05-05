const problem = {
  "id": 151,
  "title": "Reverse Words in a String",
  "slug": "reverse-words-in-a-string",
  "difficulty": "Medium",
  "topics": [
    "strings"
  ],
  "statement": "Given an input string s, reverse the order of the words. A word is defined as a sequence of non-space characters. The words in s will be separated by at least one space. Return a string of the words in reverse order concatenated by a single space. Note that s may contain leading or trailing spaces or multiple spaces between two words. The returned string should only have a single space separating the words. Do not include any extra spaces. Example 1: Example 2: Example 3: Constraints: Follow-up: If the string data type is mutable in your language, can you solve it in-place with O(1) extra space?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"the sky is blue\"",
      "output": "\"blue is sky the\""
    },
    {
      "input": "s = \"  hello world  \"",
      "output": "\"world hello\""
    },
    {
      "input": "s = \"a good   example\"",
      "output": "\"example good a\""
    }
  ],
  "testcases": [
    {
      "input": "s = \"the sky is blue\"",
      "output": "\"blue is sky the\""
    },
    {
      "input": "s = \"  hello world  \"",
      "output": "\"world hello\""
    },
    {
      "input": "s = \"a good   example\"",
      "output": "\"example good a\""
    }
  ]
};

export default problem;
