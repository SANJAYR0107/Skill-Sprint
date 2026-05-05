const problem = {
  "id": 385,
  "title": "Unique Substrings in Wraparound String",
  "slug": "unique-substrings-in-wraparound-string",
  "difficulty": "Medium",
  "topics": [
    "strings",
    "dp"
  ],
  "statement": "We define the string base to be the infinite wraparound string of \"abcdefghijklmnopqrstuvwxyz\", so base will look like this: Given a string s, return the number of unique non-empty substrings of s are present in base. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"a\"",
      "output": "1"
    },
    {
      "input": "s = \"cac\"",
      "output": "2"
    },
    {
      "input": "s = \"zab\"",
      "output": "6"
    }
  ],
  "testcases": [
    {
      "input": "s = \"a\"",
      "output": "1"
    },
    {
      "input": "s = \"cac\"",
      "output": "2"
    },
    {
      "input": "s = \"zab\"",
      "output": "6"
    }
  ]
};

export default problem;
