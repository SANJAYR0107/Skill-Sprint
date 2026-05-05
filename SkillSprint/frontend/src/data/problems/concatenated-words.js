const problem = {
  "id": 388,
  "title": "Concatenated Words",
  "slug": "concatenated-words",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "strings",
    "dp",
    "dfs"
  ],
  "statement": "Given an array of strings words (without duplicates), return all the concatenated words in the given list of words. A concatenated word is defined as a string that is comprised entirely of at least two shorter words (not necessarily distinct) in the given array. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "words = [\"cat\",\"cats\",\"catsdogcats\",\"dog\",\"dogcatsdog\",\"hippopotamuses\",\"rat\",\"ratcatdogcat\"]",
      "output": "[\"catsdogcats\",\"dogcatsdog\",\"ratcatdogcat\"]"
    },
    {
      "input": "words = [\"cat\",\"dog\",\"catdog\"]",
      "output": "[\"catdog\"]"
    }
  ],
  "testcases": [
    {
      "input": "words = [\"cat\",\"cats\",\"catsdogcats\",\"dog\",\"dogcatsdog\",\"hippopotamuses\",\"rat\",\"ratcatdogcat\"]",
      "output": "[\"catsdogcats\",\"dogcatsdog\",\"ratcatdogcat\"]"
    },
    {
      "input": "words = [\"cat\",\"dog\",\"catdog\"]",
      "output": "[\"catdog\"]"
    }
  ]
};

export default problem;
