const problem = {
  "id": 139,
  "title": "Word Break",
  "slug": "word-break",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "hash",
    "strings",
    "dp"
  ],
  "statement": "Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words. Note that the same word in the dictionary may be reused multiple times in the segmentation. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"leetcode\", wordDict = [\"leet\",\"code\"]",
      "output": "true"
    },
    {
      "input": "s = \"applepenapple\", wordDict = [\"apple\",\"pen\"]",
      "output": "true"
    },
    {
      "input": "s = \"catsandog\", wordDict = [\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "s = \"leetcode\", wordDict = [\"leet\",\"code\"]",
      "output": "true"
    },
    {
      "input": "s = \"applepenapple\", wordDict = [\"apple\",\"pen\"]",
      "output": "true"
    },
    {
      "input": "s = \"catsandog\", wordDict = [\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]",
      "output": "false"
    }
  ]
};

export default problem;
