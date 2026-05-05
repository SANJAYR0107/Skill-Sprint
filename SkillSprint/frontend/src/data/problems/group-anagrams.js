const problem = {
  "id": 49,
  "title": "Group Anagrams",
  "slug": "group-anagrams",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "hash",
    "strings"
  ],
  "statement": "Given an array of strings strs, group the anagrams together. You can return the answer in any order. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
      "output": "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]"
    },
    {
      "input": "strs = [\"\"]",
      "output": "[[\"\"]]"
    },
    {
      "input": "strs = [\"a\"]",
      "output": "[[\"a\"]]"
    }
  ],
  "testcases": [
    {
      "input": "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
      "output": "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]"
    },
    {
      "input": "strs = [\"\"]",
      "output": "[[\"\"]]"
    },
    {
      "input": "strs = [\"a\"]",
      "output": "[[\"a\"]]"
    }
  ]
};

export default problem;
