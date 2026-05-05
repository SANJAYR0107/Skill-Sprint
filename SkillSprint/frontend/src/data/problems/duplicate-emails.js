const problem = {
  "id": 175,
  "title": "Duplicate Emails",
  "slug": "duplicate-emails",
  "difficulty": "Easy",
  "topics": [
    "arrays"
  ],
  "statement": "Table: Person Write a solution to report all the duplicate emails. Note that it's guaranteed that the email field is not NULL. Return the result table in any order. The result format is in the following example. Example 1:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "Person table:\n+----+---------+\n| id | email   |\n+----+---------+\n| 1  | a@b.com |\n| 2  | c@d.com |\n| 3  | a@b.com |\n+----+---------+",
      "output": "+---------+\n| Email   |\n+---------+\n| a@b.com |\n+---------+"
    }
  ],
  "testcases": [
    {
      "input": "Person table:\n+----+---------+\n| id | email   |\n+----+---------+\n| 1  | a@b.com |\n| 2  | c@d.com |\n| 3  | a@b.com |\n+----+---------+",
      "output": "+---------+\n| Email   |\n+---------+\n| a@b.com |\n+---------+"
    }
  ]
};

export default problem;
