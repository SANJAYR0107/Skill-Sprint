const problem = {
  "id": 497,
  "title": "Biggest Single Number",
  "slug": "biggest-single-number",
  "difficulty": "Easy",
  "topics": [
    "arrays"
  ],
  "statement": "Table: MyNumbers A single number is a number that appeared only once in the MyNumbers table. Find the largest single number. If there is no single number, report null. The result format is in the following example. Example 1: Example 2:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "MyNumbers table:\n+-----+\n| num |\n+-----+\n| 8   |\n| 8   |\n| 3   |\n| 3   |\n| 1   |\n| 4   |\n| 5   |\n| 6   |\n+-----+",
      "output": "+-----+\n| num |\n+-----+\n| 6   |\n+-----+"
    },
    {
      "input": "MyNumbers table:\n+-----+\n| num |\n+-----+\n| 8   |\n| 8   |\n| 7   |\n| 7   |\n| 3   |\n| 3   |\n| 3   |\n+-----+",
      "output": "+------+\n| num  |\n+------+\n| null |\n+------+"
    }
  ],
  "testcases": [
    {
      "input": "MyNumbers table:\n+-----+\n| num |\n+-----+\n| 8   |\n| 8   |\n| 3   |\n| 3   |\n| 1   |\n| 4   |\n| 5   |\n| 6   |\n+-----+",
      "output": "+-----+\n| num |\n+-----+\n| 6   |\n+-----+"
    },
    {
      "input": "MyNumbers table:\n+-----+\n| num |\n+-----+\n| 8   |\n| 8   |\n| 7   |\n| 7   |\n| 3   |\n| 3   |\n| 3   |\n+-----+",
      "output": "+------+\n| num  |\n+------+\n| null |\n+------+"
    }
  ]
};

export default problem;
