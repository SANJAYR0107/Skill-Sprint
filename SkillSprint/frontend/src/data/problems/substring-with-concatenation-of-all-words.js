const problem = {
  "id": 30,
  "title": "Substring with Concatenation of All Words",
  "slug": "substring-with-concatenation-of-all-words",
  "difficulty": "Hard",
  "topics": [
    "hash",
    "strings"
  ],
  "statement": "You are given a string s and an array of strings words. All the strings of words are of the same length. A concatenated string is a string that exactly contains all the strings of any permutation of words concatenated. Return an array of the starting indices of all the concatenated substrings in s. You can return the answer in any order. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"barfoothefoobarman\", words = [\"foo\",\"bar\"]",
      "output": "[0,9]"
    },
    {
      "input": "s = \"wordgoodgoodgoodbestword\", words = [\"word\",\"good\",\"best\",\"word\"]",
      "output": "[]"
    },
    {
      "input": "s = \"barfoofoobarthefoobarman\", words = [\"bar\",\"foo\",\"the\"]",
      "output": "[6,9,12]"
    }
  ],
  "testcases": [
    {
      "input": "s = \"barfoothefoobarman\", words = [\"foo\",\"bar\"]",
      "output": "[0,9]"
    },
    {
      "input": "s = \"wordgoodgoodgoodbestword\", words = [\"word\",\"good\",\"best\",\"word\"]",
      "output": "[]"
    },
    {
      "input": "s = \"barfoofoobarthefoobarman\", words = [\"bar\",\"foo\",\"the\"]",
      "output": "[6,9,12]"
    }
  ]
};

export default problem;
