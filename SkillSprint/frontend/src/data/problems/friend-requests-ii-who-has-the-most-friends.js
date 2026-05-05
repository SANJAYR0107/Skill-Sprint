const problem = {
  "id": 488,
  "title": "Friend Requests II: Who Has the Most Friends",
  "slug": "friend-requests-ii-who-has-the-most-friends",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Table: RequestAccepted Write a solution to find the people who have the most friends and the most friends number. The test cases are generated so that only one person has the most friends. The result format is in the following example. Example 1: Follow up: In the real world, multiple people could have the same most number of friends. Could you find all these people in this case?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "RequestAccepted table:\n+--------------+-------------+-------------+\n| requester_id | accepter_id | accept_date |\n+--------------+-------------+-------------+\n| 1            | 2           | 2016/06/03  |\n| 1            | 3           | 2016/06/08  |\n| 2            | 3           | 2016/06/08  |\n| 3            | 4           | 2016/06/09  |\n+--------------+-------------+-------------+",
      "output": "+----+-----+\n| id | num |\n+----+-----+\n| 3  | 3   |\n+----+-----+"
    }
  ],
  "testcases": [
    {
      "input": "RequestAccepted table:\n+--------------+-------------+-------------+\n| requester_id | accepter_id | accept_date |\n+--------------+-------------+-------------+\n| 1            | 2           | 2016/06/03  |\n| 1            | 3           | 2016/06/08  |\n| 2            | 3           | 2016/06/08  |\n| 3            | 4           | 2016/06/09  |\n+--------------+-------------+-------------+",
      "output": "+----+-----+\n| id | num |\n+----+-----+\n| 3  | 3   |\n+----+-----+"
    }
  ]
};

export default problem;
