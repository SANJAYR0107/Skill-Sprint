const problem = {
  "id": 131,
  "title": "Palindrome Partitioning",
  "slug": "palindrome-partitioning",
  "difficulty": "Medium",
  "topics": [
    "strings",
    "dp"
  ],
  "statement": "Given a string s, partition s such that every substring of the partition is a palindrome. Return all possible palindrome partitioning of s. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"aab\"",
      "output": "[[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]"
    },
    {
      "input": "s = \"a\"",
      "output": "[[\"a\"]]"
    }
  ],
  "testcases": [
    {
      "input": "s = \"aab\"",
      "output": "[[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]"
    },
    {
      "input": "s = \"a\"",
      "output": "[[\"a\"]]"
    }
  ]
};

export default problem;
