const problem = {
  "id": 119,
  "title": "Pascal's Triangle II",
  "slug": "pascals-triangle-ii",
  "difficulty": "Easy",
  "topics": [
    "arrays",
    "dp"
  ],
  "statement": "Given an integer rowIndex, return the rowIndexth (0-indexed) row of the Pascal's triangle. In Pascal's triangle, each number is the sum of the two numbers directly above it as shown: Example 1: Example 2: Example 3: Constraints: Follow up: Could you optimize your algorithm to use only O(rowIndex) extra space?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "rowIndex = 3",
      "output": "[1,3,3,1]"
    },
    {
      "input": "rowIndex = 0",
      "output": "[1]"
    },
    {
      "input": "rowIndex = 1",
      "output": "[1,1]"
    }
  ],
  "testcases": [
    {
      "input": "rowIndex = 3",
      "output": "[1,3,3,1]"
    },
    {
      "input": "rowIndex = 0",
      "output": "[1]"
    },
    {
      "input": "rowIndex = 1",
      "output": "[1,1]"
    }
  ]
};

export default problem;
