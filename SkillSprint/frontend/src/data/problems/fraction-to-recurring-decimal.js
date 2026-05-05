const problem = {
  "id": 160,
  "title": "Fraction to Recurring Decimal",
  "slug": "fraction-to-recurring-decimal",
  "difficulty": "Medium",
  "topics": [
    "hash",
    "math",
    "strings"
  ],
  "statement": "Given two integers representing the numerator and denominator of a fraction, return the fraction in string format. If the fractional part is repeating, enclose the repeating part in parentheses. If multiple answers are possible, return any of them. It is guaranteed that the length of the answer string is less than 104 for all the given inputs. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "numerator = 1, denominator = 2",
      "output": "\"0.5\""
    },
    {
      "input": "numerator = 2, denominator = 1",
      "output": "\"2\""
    },
    {
      "input": "numerator = 4, denominator = 333",
      "output": "\"0.(012)\""
    }
  ],
  "testcases": [
    {
      "input": "numerator = 1, denominator = 2",
      "output": "\"0.5\""
    },
    {
      "input": "numerator = 2, denominator = 1",
      "output": "\"2\""
    },
    {
      "input": "numerator = 4, denominator = 333",
      "output": "\"0.(012)\""
    }
  ]
};

export default problem;
