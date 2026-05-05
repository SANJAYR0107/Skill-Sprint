const problem = {
  "id": 440,
  "title": "Complex Number Multiplication",
  "slug": "complex-number-multiplication",
  "difficulty": "Medium",
  "topics": [
    "math",
    "strings"
  ],
  "statement": "A complex number can be represented as a string on the form \"real+imaginaryi\" where: Given two complex numbers num1 and num2 as strings, return a string of the complex number that represents their multiplications. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "num1 = \"1+1i\", num2 = \"1+1i\"",
      "output": "\"0+2i\""
    },
    {
      "input": "num1 = \"1+-1i\", num2 = \"1+-1i\"",
      "output": "\"0+-2i\""
    }
  ],
  "testcases": [
    {
      "input": "num1 = \"1+1i\", num2 = \"1+1i\"",
      "output": "\"0+2i\""
    },
    {
      "input": "num1 = \"1+-1i\", num2 = \"1+-1i\"",
      "output": "\"0+-2i\""
    }
  ]
};

export default problem;
