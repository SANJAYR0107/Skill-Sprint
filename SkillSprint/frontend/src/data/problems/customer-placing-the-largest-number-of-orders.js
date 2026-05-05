const problem = {
  "id": 474,
  "title": "Customer Placing the Largest Number of Orders",
  "slug": "customer-placing-the-largest-number-of-orders",
  "difficulty": "Easy",
  "topics": [
    "arrays"
  ],
  "statement": "Table: Orders Write a solution to find the customer_number for the customer who has placed the largest number of orders. The test cases are generated so that exactly one customer will have placed more orders than any other customer. The result format is in the following example. Example 1: Follow up: What if more than one customer has the largest number of orders, can you find all the customer_number in this case?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "Orders table:\n+--------------+-----------------+\n| order_number | customer_number |\n+--------------+-----------------+\n| 1            | 1               |\n| 2            | 2               |\n| 3            | 3               |\n| 4            | 3               |\n+--------------+-----------------+",
      "output": "+-----------------+\n| customer_number |\n+-----------------+\n| 3               |\n+-----------------+"
    }
  ],
  "testcases": [
    {
      "input": "Orders table:\n+--------------+-----------------+\n| order_number | customer_number |\n+--------------+-----------------+\n| 1            | 1               |\n| 2            | 2               |\n| 3            | 3               |\n| 4            | 3               |\n+--------------+-----------------+",
      "output": "+-----------------+\n| customer_number |\n+-----------------+\n| 3               |\n+-----------------+"
    }
  ]
};

export default problem;
