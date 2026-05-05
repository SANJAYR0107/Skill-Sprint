const problem = {
  "id": 174,
  "title": "Employees Earning More Than Their Managers",
  "slug": "employees-earning-more-than-their-managers",
  "difficulty": "Easy",
  "topics": [
    "arrays"
  ],
  "statement": "Table: Employee Write a solution to find the employees who earn more than their managers. Return the result table in any order. The result format is in the following example. Example 1:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "Employee table:\n+----+-------+--------+-----------+\n| id | name  | salary | managerId |\n+----+-------+--------+-----------+\n| 1  | Joe   | 70000  | 3         |\n| 2  | Henry | 80000  | 4         |\n| 3  | Sam   | 60000  | Null      |\n| 4  | Max   | 90000  | Null      |\n+----+-------+--------+-----------+",
      "output": "+----------+\n| Employee |\n+----------+\n| Joe      |\n+----------+"
    }
  ],
  "testcases": [
    {
      "input": "Employee table:\n+----+-------+--------+-----------+\n| id | name  | salary | managerId |\n+----+-------+--------+-----------+\n| 1  | Joe   | 70000  | 3         |\n| 2  | Henry | 80000  | 4         |\n| 3  | Sam   | 60000  | Null      |\n| 4  | Max   | 90000  | Null      |\n+----+-------+--------+-----------+",
      "output": "+----------+\n| Employee |\n+----------+\n| Joe      |\n+----------+"
    }
  ]
};

export default problem;
