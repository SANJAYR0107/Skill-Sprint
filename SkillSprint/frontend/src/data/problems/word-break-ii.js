const problem = {
  "id": 140,
  "title": "Word Break II",
  "slug": "word-break-ii",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "hash",
    "strings",
    "dp"
  ],
  "statement": "Given a string s and a dictionary of strings wordDict, add spaces in s to construct a sentence where each word is a valid dictionary word. Return all such possible sentences in any order. Note that the same word in the dictionary may be reused multiple times in the segmentation. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"catsanddog\", wordDict = [\"cat\",\"cats\",\"and\",\"sand\",\"dog\"]",
      "output": "[\"cats and dog\",\"cat sand dog\"]"
    },
    {
      "input": "s = \"pineapplepenapple\", wordDict = [\"apple\",\"pen\",\"applepen\",\"pine\",\"pineapple\"]",
      "output": "[\"pine apple pen apple\",\"pineapple pen apple\",\"pine applepen apple\"]"
    },
    {
      "input": "s = \"catsandog\", wordDict = [\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]",
      "output": "[]"
    }
  ],
  "testcases": [
    {
      "input": "s = \"catsanddog\", wordDict = [\"cat\",\"cats\",\"and\",\"sand\",\"dog\"]",
      "output": "[\"cats and dog\",\"cat sand dog\"]"
    },
    {
      "input": "s = \"pineapplepenapple\", wordDict = [\"apple\",\"pen\",\"applepen\",\"pine\",\"pineapple\"]",
      "output": "[\"pine apple pen apple\",\"pineapple pen apple\",\"pine applepen apple\"]"
    },
    {
      "input": "s = \"catsandog\", wordDict = [\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]",
      "output": "[]"
    }
  ]
};

export default problem;
