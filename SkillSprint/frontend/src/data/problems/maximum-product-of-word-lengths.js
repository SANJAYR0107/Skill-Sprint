const problem = {
  "id": 269,
  "title": "Maximum Product of Word Lengths",
  "slug": "maximum-product-of-word-lengths",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "strings"
  ],
  "statement": "Given a string array words, return the maximum value of length(word[i]) * length(word[j]) where the two words do not share common letters. If no such two words exist, return 0. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "words = [\"abcw\",\"baz\",\"foo\",\"bar\",\"xtfn\",\"abcdef\"]",
      "output": "16"
    },
    {
      "input": "words = [\"a\",\"ab\",\"abc\",\"d\",\"cd\",\"bcd\",\"abcd\"]",
      "output": "4"
    },
    {
      "input": "words = [\"a\",\"aa\",\"aaa\",\"aaaa\"]",
      "output": "0"
    }
  ],
  "testcases": [
    {
      "input": "words = [\"abcw\",\"baz\",\"foo\",\"bar\",\"xtfn\",\"abcdef\"]",
      "output": "16"
    },
    {
      "input": "words = [\"a\",\"ab\",\"abc\",\"d\",\"cd\",\"bcd\",\"abcd\"]",
      "output": "4"
    },
    {
      "input": "words = [\"a\",\"aa\",\"aaa\",\"aaaa\"]",
      "output": "0"
    }
  ]
};

export default problem;
