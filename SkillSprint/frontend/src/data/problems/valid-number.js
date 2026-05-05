const problem = {
  "id": 65,
  "title": "Valid Number",
  "slug": "valid-number",
  "difficulty": "Hard",
  "topics": [
    "strings"
  ],
  "statement": "Given a string s, return whether s is a valid number. For example, all the following are valid numbers: \"2\", \"0089\", \"-0.1\", \"+3.14\", \"4.\", \"-.9\", \"2e10\", \"-90E3\", \"3e+7\", \"+6e-1\", \"53.5e93\", \"-123.456e789\", while the following are not valid numbers: \"abc\", \"1a\", \"1e\", \"e3\", \"99e2.5\", \"--6\", \"-+3\", \"95a54e53\". Formally, a valid number is defined using one of the following definitions: An integer number is defined with an optional sign '-' or '+' followed by digits. A decimal number is defined with an optional sign '-' or '+' followed by one of the following definitions: An exponent is defined with an exponent notation 'e' or 'E' followed by an integer number. The digits are defined as one or more digits. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"0\"",
      "output": "true"
    },
    {
      "input": "s = \"e\"",
      "output": "false"
    },
    {
      "input": "s = \".\"",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "s = \"0\"",
      "output": "true"
    },
    {
      "input": "s = \"e\"",
      "output": "false"
    },
    {
      "input": "s = \".\"",
      "output": "false"
    }
  ]
};

export default problem;
