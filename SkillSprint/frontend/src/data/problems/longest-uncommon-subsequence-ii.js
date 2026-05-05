const problem = {
  "id": 430,
  "title": "Longest Uncommon Subsequence II",
  "slug": "longest-uncommon-subsequence-ii",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "hash",
    "strings"
  ],
  "statement": "Given an array of strings strs, return the length of the longest uncommon subsequence between them. If the longest uncommon subsequence does not exist, return -1. An uncommon subsequence between an array of strings is a string that is a subsequence of one string but not the others. A subsequence of a string s is a string that can be obtained after deleting any number of characters from s. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "strs = [\"aba\",\"cdc\",\"eae\"]",
      "output": "3"
    },
    {
      "input": "strs = [\"aaa\",\"aaa\",\"aa\"]",
      "output": "-1"
    }
  ],
  "testcases": [
    {
      "input": "strs = [\"aba\",\"cdc\",\"eae\"]",
      "output": "3"
    },
    {
      "input": "strs = [\"aaa\",\"aaa\",\"aa\"]",
      "output": "-1"
    }
  ]
};

export default problem;
