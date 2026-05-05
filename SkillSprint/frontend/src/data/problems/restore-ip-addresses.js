const problem = {
  "id": 93,
  "title": "Restore IP Addresses",
  "slug": "restore-ip-addresses",
  "difficulty": "Medium",
  "topics": [
    "strings"
  ],
  "statement": "A valid IP address consists of exactly four integers separated by single dots. Each integer is between 0 and 255 (inclusive) and cannot have leading zeros. Given a string s containing only digits, return all possible valid IP addresses that can be formed by inserting dots into s. You are not allowed to reorder or remove any digits in s. You may return the valid IP addresses in any order. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"25525511135\"",
      "output": "[\"255.255.11.135\",\"255.255.111.35\"]"
    },
    {
      "input": "s = \"0000\"",
      "output": "[\"0.0.0.0\"]"
    },
    {
      "input": "s = \"101023\"",
      "output": "[\"1.0.10.23\",\"1.0.102.3\",\"10.1.0.23\",\"10.10.2.3\",\"101.0.2.3\"]"
    }
  ],
  "testcases": [
    {
      "input": "s = \"25525511135\"",
      "output": "[\"255.255.11.135\",\"255.255.111.35\"]"
    },
    {
      "input": "s = \"0000\"",
      "output": "[\"0.0.0.0\"]"
    },
    {
      "input": "s = \"101023\"",
      "output": "[\"1.0.10.23\",\"1.0.102.3\",\"10.1.0.23\",\"10.10.2.3\",\"101.0.2.3\"]"
    }
  ]
};

export default problem;
