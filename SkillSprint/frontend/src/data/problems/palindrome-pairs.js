const problem = {
  "id": 283,
  "title": "Palindrome Pairs",
  "slug": "palindrome-pairs",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "hash",
    "strings"
  ],
  "statement": "You are given a 0-indexed array of unique strings words. A palindrome pair is a pair of integers (i, j) such that: Return an array of all the palindrome pairs of words. You must write an algorithm with O(sum of words[i].length) runtime complexity. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "words = [\"abcd\",\"dcba\",\"lls\",\"s\",\"sssll\"]",
      "output": "[[0,1],[1,0],[3,2],[2,4]]"
    },
    {
      "input": "words = [\"bat\",\"tab\",\"cat\"]",
      "output": "[[0,1],[1,0]]"
    },
    {
      "input": "words = [\"a\",\"\"]",
      "output": "[[0,1],[1,0]]"
    }
  ],
  "testcases": [
    {
      "input": "words = [\"abcd\",\"dcba\",\"lls\",\"s\",\"sssll\"]",
      "output": "[[0,1],[1,0],[3,2],[2,4]]"
    },
    {
      "input": "words = [\"bat\",\"tab\",\"cat\"]",
      "output": "[[0,1],[1,0]]"
    },
    {
      "input": "words = [\"a\",\"\"]",
      "output": "[[0,1],[1,0]]"
    }
  ]
};

export default problem;
