const problem = {
  "id": 169,
  "title": "Second Highest Salary",
  "slug": "second-highest-salary",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Table: Employee Write a solution to find the second highest distinct salary from the Employee table. If there is no second highest salary, return null (return None in Pandas). The result format is in the following example. Example 1: Example 2:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "Employee table:\n+----+--------+\n| id | salary |\n+----+--------+\n| 1  | 100    |\n| 2  | 200    |\n| 3  | 300    |\n+----+--------+",
      "output": "+---------------------+\n| SecondHighestSalary |\n+---------------------+\n| 200                 |\n+---------------------+"
    },
    {
      "input": "Employee table:\n+----+--------+\n| id | salary |\n+----+--------+\n| 1  | 100    |\n+----+--------+",
      "output": "+---------------------+\n| SecondHighestSalary |\n+---------------------+\n| null                |\n+---------------------+"
    }
  ],
  "testcases": [
    {
      "input": "Employee table:\n+----+--------+\n| id | salary |\n+----+--------+\n| 1  | 100    |\n| 2  | 200    |\n| 3  | 300    |\n+----+--------+",
      "output": "+---------------------+\n| SecondHighestSalary |\n+---------------------+\n| 200                 |\n+---------------------+"
    },
    {
      "input": "Employee table:\n+----+--------+\n| id | salary |\n+----+--------+\n| 1  | 100    |\n+----+--------+",
      "output": "+---------------------+\n| SecondHighestSalary |\n+---------------------+\n| null                |\n+---------------------+"
    }
  ]
};

export default problem;
