const problem = {
  "id": 176,
  "title": "Customers Who Never Order",
  "slug": "customers-who-never-order",
  "difficulty": "Easy",
  "topics": [
    "arrays"
  ],
  "statement": "Table: Customers Table: Orders Write a solution to find all customers who never order anything. Return the result table in any order. The result format is in the following example. Example 1:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "Customers table:\n+----+-------+\n| id | name  |\n+----+-------+\n| 1  | Joe   |\n| 2  | Henry |\n| 3  | Sam   |\n| 4  | Max   |\n+----+-------+\nOrders table:\n+----+------------+\n| id | customerId |\n+----+------------+\n| 1  | 3          |\n| 2  | 1          |\n+----+------------+",
      "output": "+-----------+\n| Customers |\n+-----------+\n| Henry     |\n| Max       |\n+-----------+"
    }
  ],
  "testcases": [
    {
      "input": "Customers table:\n+----+-------+\n| id | name  |\n+----+-------+\n| 1  | Joe   |\n| 2  | Henry |\n| 3  | Sam   |\n| 4  | Max   |\n+----+-------+\nOrders table:\n+----+------------+\n| id | customerId |\n+----+------------+\n| 1  | 3          |\n| 2  | 1          |\n+----+------------+",
      "output": "+-----------+\n| Customers |\n+-----------+\n| Henry     |\n| Max       |\n+-----------+"
    }
  ]
};

export default problem;
