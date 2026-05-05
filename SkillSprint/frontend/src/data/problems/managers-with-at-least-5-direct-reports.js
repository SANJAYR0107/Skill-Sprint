const problem = {
  "id": 465,
  "title": "Managers with at Least 5 Direct Reports",
  "slug": "managers-with-at-least-5-direct-reports",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Table: Employee Write a solution to find managers with at least five direct reports. Return the result table in any order. The result format is in the following example. Example 1:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "Employee table:\n+-----+-------+------------+-----------+\n| id  | name  | department | managerId |\n+-----+-------+------------+-----------+\n| 101 | John  | A          | null      |\n| 102 | Dan   | A          | 101       |\n| 103 | James | A          | 101       |\n| 104 | Amy   | A          | 101       |\n| 105 | Anne  | A          | 101       |\n| 106 | Ron   | B          | 101       |\n+-----+-------+------------+-----------+",
      "output": "+------+\n| name |\n+------+\n| John |\n+------+"
    }
  ],
  "testcases": [
    {
      "input": "Employee table:\n+-----+-------+------------+-----------+\n| id  | name  | department | managerId |\n+-----+-------+------------+-----------+\n| 101 | John  | A          | null      |\n| 102 | Dan   | A          | 101       |\n| 103 | James | A          | 101       |\n| 104 | Amy   | A          | 101       |\n| 105 | Anne  | A          | 101       |\n| 106 | Ron   | B          | 101       |\n+-----+-------+------------+-----------+",
      "output": "+------+\n| name |\n+------+\n| John |\n+------+"
    }
  ]
};

export default problem;
