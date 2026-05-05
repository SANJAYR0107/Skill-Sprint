const problem = {
  "id": 432,
  "title": "Longest Word in Dictionary through Deleting",
  "slug": "longest-word-in-dictionary-through-deleting",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "strings"
  ],
  "statement": "Given a string s and a string array dictionary, return the longest string in the dictionary that can be formed by deleting some of the given string characters. If there is more than one possible result, return the longest word with the smallest lexicographical order. If there is no possible result, return the empty string. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"abpcplea\", dictionary = [\"ale\",\"apple\",\"monkey\",\"plea\"]",
      "output": "\"apple\""
    },
    {
      "input": "s = \"abpcplea\", dictionary = [\"a\",\"b\",\"c\"]",
      "output": "\"a\""
    }
  ],
  "testcases": [
    {
      "input": "s = \"abpcplea\", dictionary = [\"ale\",\"apple\",\"monkey\",\"plea\"]",
      "output": "\"apple\""
    },
    {
      "input": "s = \"abpcplea\", dictionary = [\"a\",\"b\",\"c\"]",
      "output": "\"a\""
    }
  ]
};

export default problem;
