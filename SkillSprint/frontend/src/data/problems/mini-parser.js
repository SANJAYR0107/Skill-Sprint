const problem = {
  "id": 315,
  "title": "Mini Parser",
  "slug": "mini-parser",
  "difficulty": "Medium",
  "topics": [
    "strings",
    "dfs"
  ],
  "statement": "Given a string s represents the serialization of a nested list, implement a parser to deserialize it and return the deserialized NestedInteger. Each element is either an integer or a list whose elements may also be integers or other lists. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"324\"",
      "output": "324"
    },
    {
      "input": "s = \"[123,[456,[789]]]\"",
      "output": "[123,[456,[789]]]"
    }
  ],
  "testcases": [
    {
      "input": "s = \"324\"",
      "output": "324"
    },
    {
      "input": "s = \"[123,[456,[789]]]\"",
      "output": "[123,[456,[789]]]"
    }
  ]
};

export default problem;
