const problem = {
  "id": 494,
  "title": "Triangle Judgement",
  "slug": "triangle-judgement",
  "difficulty": "Easy",
  "topics": [
    "arrays"
  ],
  "statement": "Table: Triangle Report for every three line segments whether they can form a triangle. Return the result table in any order. The result format is in the following example. Example 1:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "Triangle table:\n+----+----+----+\n| x  | y  | z  |\n+----+----+----+\n| 13 | 15 | 30 |\n| 10 | 20 | 15 |\n+----+----+----+",
      "output": "+----+----+----+----------+\n| x  | y  | z  | triangle |\n+----+----+----+----------+\n| 13 | 15 | 30 | No       |\n| 10 | 20 | 15 | Yes      |\n+----+----+----+----------+"
    }
  ],
  "testcases": [
    {
      "input": "Triangle table:\n+----+----+----+\n| x  | y  | z  |\n+----+----+----+\n| 13 | 15 | 30 |\n| 10 | 20 | 15 |\n+----+----+----+",
      "output": "+----+----+----+----------+\n| x  | y  | z  | triangle |\n+----+----+----+----------+\n| 13 | 15 | 30 | No       |\n| 10 | 20 | 15 | Yes      |\n+----+----+----+----------+"
    }
  ]
};

export default problem;
