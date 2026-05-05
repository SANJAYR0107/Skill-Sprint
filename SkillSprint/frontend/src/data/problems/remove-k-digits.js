const problem = {
  "id": 332,
  "title": "Remove K Digits",
  "slug": "remove-k-digits",
  "difficulty": "Medium",
  "topics": [
    "strings",
    "greedy"
  ],
  "statement": "Given string num representing a non-negative integer num, and an integer k, return the smallest possible integer after removing k digits from num. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "num = \"1432219\", k = 3",
      "output": "\"1219\""
    },
    {
      "input": "num = \"10200\", k = 1",
      "output": "\"200\""
    },
    {
      "input": "num = \"10\", k = 2",
      "output": "\"0\""
    }
  ],
  "testcases": [
    {
      "input": "num = \"1432219\", k = 3",
      "output": "\"1219\""
    },
    {
      "input": "num = \"10200\", k = 1",
      "output": "\"200\""
    },
    {
      "input": "num = \"10\", k = 2",
      "output": "\"0\""
    }
  ]
};

export default problem;
