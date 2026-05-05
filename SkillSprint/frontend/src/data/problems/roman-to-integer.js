const problem = {
  "id": 13,
  "title": "Roman to Integer",
  "slug": "roman-to-integer",
  "difficulty": "Easy",
  "topics": [
    "hash",
    "math",
    "strings"
  ],
  "statement": "Roman numerals are represented by seven different symbols: I, V, X, L, C, D and M. For example, 2 is written as II in Roman numeral, just two ones added together. 12 is written as XII, which is simply X + II. The number 27 is written as XXVII, which is XX + V + II. Roman numerals are usually written largest to smallest from left to right. However, the numeral for four is not IIII. Instead, the number four is written as IV. Because the one is before the five we subtract it making four. The same principle applies to the number nine, which is written as IX. There are six instances where subtraction is used: Given a roman numeral, convert it to an integer. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"III\"",
      "output": "3"
    },
    {
      "input": "s = \"LVIII\"",
      "output": "58"
    },
    {
      "input": "s = \"MCMXCIV\"",
      "output": "1994"
    }
  ],
  "testcases": [
    {
      "input": "s = \"III\"",
      "output": "3"
    },
    {
      "input": "s = \"LVIII\"",
      "output": "58"
    },
    {
      "input": "s = \"MCMXCIV\"",
      "output": "1994"
    }
  ]
};

export default problem;
