const problem = {
  "id": 323,
  "title": "UTF-8 Validation",
  "slug": "utf-8-validation",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Given an integer array data representing the data, return whether it is a valid UTF-8 encoding (i.e. it translates to a sequence of valid UTF-8 encoded characters). A character in UTF8 can be from 1 to 4 bytes long, subjected to the following rules: This is how the UTF-8 encoding would work: x denotes a bit in the binary form of a byte that may be either 0 or 1. Note: The input is an array of integers. Only the least significant 8 bits of each integer is used to store the data. This means each integer represents only 1 byte of data. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "data = [197,130,1]",
      "output": "true"
    },
    {
      "input": "data = [235,140,4]",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "data = [197,130,1]",
      "output": "true"
    },
    {
      "input": "data = [235,140,4]",
      "output": "false"
    }
  ]
};

export default problem;
