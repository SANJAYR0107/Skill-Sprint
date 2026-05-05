const problem = {
  "id": 325,
  "title": "Longest Substring with At Least K Repeating Characters",
  "slug": "longest-substring-with-at-least-k-repeating-characters",
  "difficulty": "Medium",
  "topics": [
    "hash",
    "strings"
  ],
  "statement": "Given a string s and an integer k, return the length of the longest substring of s such that the frequency of each character in this substring is greater than or equal to k. if no such substring exists, return 0. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"aaabb\", k = 3",
      "output": "3"
    },
    {
      "input": "s = \"ababbc\", k = 2",
      "output": "5"
    }
  ],
  "testcases": [
    {
      "input": "s = \"aaabb\", k = 3",
      "output": "3"
    },
    {
      "input": "s = \"ababbc\", k = 2",
      "output": "5"
    }
  ]
};

export default problem;
