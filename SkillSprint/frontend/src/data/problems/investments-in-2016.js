const problem = {
  "id": 473,
  "title": "Investments in 2016",
  "slug": "investments-in-2016",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Table: Insurance Write a solution to report the sum of all total investment values in 2016 tiv_2016, for all policyholders who: Round tiv_2016 to two decimal places. The result format is in the following example. Example 1:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "Insurance table:\n+-----+----------+----------+-----+-----+\n| pid | tiv_2015 | tiv_2016 | lat | lon |\n+-----+----------+----------+-----+-----+\n| 1   | 10       | 5        | 10  | 10  |\n| 2   | 20       | 20       | 20  | 20  |\n| 3   | 10       | 30       | 20  | 20  |\n| 4   | 10       | 40       | 40  | 40  |\n+-----+----------+----------+-----+-----+",
      "output": "+----------+\n| tiv_2016 |\n+----------+\n| 45.00    |\n+----------+"
    }
  ],
  "testcases": [
    {
      "input": "Insurance table:\n+-----+----------+----------+-----+-----+\n| pid | tiv_2015 | tiv_2016 | lat | lon |\n+-----+----------+----------+-----+-----+\n| 1   | 10       | 5        | 10  | 10  |\n| 2   | 20       | 20       | 20  | 20  |\n| 3   | 10       | 30       | 20  | 20  |\n| 4   | 10       | 40       | 40  | 40  |\n+-----+----------+----------+-----+-----+",
      "output": "+----------+\n| tiv_2016 |\n+----------+\n| 45.00    |\n+----------+"
    }
  ]
};

export default problem;
