const problem = {
  "id": 97,
  "title": "Interleaving String",
  "slug": "interleaving-string",
  "difficulty": "Medium",
  "topics": [
    "strings",
    "dp"
  ],
  "statement": "Given strings s1, s2, and s3, find whether s3 is formed by an interleaving of s1 and s2. An interleaving of two strings s and t is a configuration where s and t are divided into n and m substrings respectively, such that: Note: a + b is the concatenation of strings a and b. Example 1: Example 2: Example 3: Constraints: Follow up: Could you solve it using only O(s2.length) additional memory space?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s1 = \"aabcc\", s2 = \"dbbca\", s3 = \"aadbbcbcac\"",
      "output": "true"
    },
    {
      "input": "s1 = \"aabcc\", s2 = \"dbbca\", s3 = \"aadbbbaccc\"",
      "output": "false"
    },
    {
      "input": "s1 = \"\", s2 = \"\", s3 = \"\"",
      "output": "true"
    }
  ],
  "testcases": [
    {
      "input": "s1 = \"aabcc\", s2 = \"dbbca\", s3 = \"aadbbcbcac\"",
      "output": "true"
    },
    {
      "input": "s1 = \"aabcc\", s2 = \"dbbca\", s3 = \"aadbbbaccc\"",
      "output": "false"
    },
    {
      "input": "s1 = \"\", s2 = \"\", s3 = \"\"",
      "output": "true"
    }
  ]
};

export default problem;
