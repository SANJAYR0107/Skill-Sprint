const problem = {
  "id": 189,
  "title": "Rising Temperature",
  "slug": "rising-temperature",
  "difficulty": "Easy",
  "topics": [
    "arrays"
  ],
  "statement": "Table: Weather Write a solution to find all dates' id with higher temperatures compared to its previous dates (yesterday). Return the result table in any order. The result format is in the following example. Example 1:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "Weather table:\n+----+------------+-------------+\n| id | recordDate | temperature |\n+----+------------+-------------+\n| 1  | 2015-01-01 | 10          |\n| 2  | 2015-01-02 | 25          |\n| 3  | 2015-01-03 | 20          |\n| 4  | 2015-01-04 | 30          |\n+----+------------+-------------+",
      "output": "+----+\n| id |\n+----+\n| 2  |\n| 4  |\n+----+"
    }
  ],
  "testcases": [
    {
      "input": "Weather table:\n+----+------------+-------------+\n| id | recordDate | temperature |\n+----+------------+-------------+\n| 1  | 2015-01-01 | 10          |\n| 2  | 2015-01-02 | 25          |\n| 3  | 2015-01-03 | 20          |\n| 4  | 2015-01-04 | 30          |\n+----+------------+-------------+",
      "output": "+----+\n| id |\n+----+\n| 2  |\n| 4  |\n+----+"
    }
  ]
};

export default problem;
