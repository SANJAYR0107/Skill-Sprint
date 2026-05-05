const problem = {
  "id": 256,
  "title": "Bulls and Cows",
  "slug": "bulls-and-cows",
  "difficulty": "Medium",
  "topics": [
    "hash",
    "strings"
  ],
  "statement": "You are playing the Bulls and Cows game with your friend. You write down a secret number and ask your friend to guess what the number is. When your friend makes a guess, you provide a hint with the following info: Given the secret number secret and your friend's guess guess, return the hint for your friend's guess. The hint should be formatted as \"xAyB\", where x is the number of bulls and y is the number of cows. Note that both secret and guess may contain duplicate digits. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "secret = \"1807\", guess = \"7810\"",
      "output": "\"1A3B\""
    },
    {
      "input": "secret = \"1123\", guess = \"0111\"",
      "output": "\"1A1B\""
    }
  ],
  "testcases": [
    {
      "input": "secret = \"1807\", guess = \"7810\"",
      "output": "\"1A3B\""
    },
    {
      "input": "secret = \"1123\", guess = \"0111\"",
      "output": "\"1A1B\""
    }
  ]
};

export default problem;
