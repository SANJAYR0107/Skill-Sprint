const problem = {
  "id": 347,
  "title": "Strong Password Checker",
  "slug": "strong-password-checker",
  "difficulty": "Hard",
  "topics": [
    "strings",
    "greedy"
  ],
  "statement": "A password is considered strong if the below conditions are all met: Given a string password, return the minimum number of steps required to make password strong. if password is already strong, return 0. In one step, you can: Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "password = \"a\"",
      "output": "5"
    },
    {
      "input": "password = \"aA1\"",
      "output": "3"
    },
    {
      "input": "password = \"1337C0d3\"",
      "output": "0"
    }
  ],
  "testcases": [
    {
      "input": "password = \"a\"",
      "output": "5"
    },
    {
      "input": "password = \"aA1\"",
      "output": "3"
    },
    {
      "input": "password = \"1337C0d3\"",
      "output": "0"
    }
  ]
};

export default problem;
