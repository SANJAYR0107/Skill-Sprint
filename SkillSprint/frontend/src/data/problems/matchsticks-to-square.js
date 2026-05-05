const problem = {
  "id": 389,
  "title": "Matchsticks to Square",
  "slug": "matchsticks-to-square",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "dp"
  ],
  "statement": "You are given an integer array matchsticks where matchsticks[i] is the length of the ith matchstick. You want to use all the matchsticks to make one square. You should not break any stick, but you can link them up, and each matchstick must be used exactly one time. Return true if you can make this square and false otherwise. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "matchsticks = [1,1,2,2,2]",
      "output": "true"
    },
    {
      "input": "matchsticks = [3,3,3,3,4]",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "matchsticks = [1,1,2,2,2]",
      "output": "true"
    },
    {
      "input": "matchsticks = [3,3,3,3,4]",
      "output": "false"
    }
  ]
};

export default problem;
