const problem = {
  "id": 258,
  "title": "Remove Invalid Parentheses",
  "slug": "remove-invalid-parentheses",
  "difficulty": "Hard",
  "topics": [
    "strings",
    "bfs"
  ],
  "statement": "Given a string s that contains parentheses and letters, remove the minimum number of invalid parentheses to make the input string valid. Return a list of unique strings that are valid with the minimum number of removals. You may return the answer in any order. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"()())()\"",
      "output": "[\"(())()\",\"()()()\"]"
    },
    {
      "input": "s = \"(a)())()\"",
      "output": "[\"(a())()\",\"(a)()()\"]"
    },
    {
      "input": "s = \")(\"",
      "output": "[\"\"]"
    }
  ],
  "testcases": [
    {
      "input": "s = \"()())()\"",
      "output": "[\"(())()\",\"()()()\"]"
    },
    {
      "input": "s = \"(a)())()\"",
      "output": "[\"(a())()\",\"(a)()()\"]"
    },
    {
      "input": "s = \")(\"",
      "output": "[\"\"]"
    }
  ]
};

export default problem;
