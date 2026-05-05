const problem = {
  "id": 150,
  "title": "Evaluate Reverse Polish Notation",
  "slug": "evaluate-reverse-polish-notation",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "math"
  ],
  "statement": "You are given an array of strings tokens that represents an arithmetic expression in a Reverse Polish Notation. Evaluate the expression. Return an integer that represents the value of the expression. Note that: Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "tokens = [\"2\",\"1\",\"+\",\"3\",\"*\"]",
      "output": "9"
    },
    {
      "input": "tokens = [\"4\",\"13\",\"5\",\"/\",\"+\"]",
      "output": "6"
    },
    {
      "input": "tokens = [\"10\",\"6\",\"9\",\"3\",\"+\",\"-11\",\"*\",\"/\",\"*\",\"17\",\"+\",\"5\",\"+\"]",
      "output": "22"
    }
  ],
  "testcases": [
    {
      "input": "tokens = [\"2\",\"1\",\"+\",\"3\",\"*\"]",
      "output": "9"
    },
    {
      "input": "tokens = [\"4\",\"13\",\"5\",\"/\",\"+\"]",
      "output": "6"
    },
    {
      "input": "tokens = [\"10\",\"6\",\"9\",\"3\",\"+\",\"-11\",\"*\",\"/\",\"*\",\"17\",\"+\",\"5\",\"+\"]",
      "output": "22"
    }
  ]
};

export default problem;
