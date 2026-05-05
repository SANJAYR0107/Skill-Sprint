const problem = {
  "id": 407,
  "title": "Teemo Attacking",
  "slug": "teemo-attacking",
  "difficulty": "Easy",
  "topics": [
    "arrays"
  ],
  "statement": "Our hero Teemo is attacking an enemy Ashe with poison attacks! When Teemo attacks Ashe, Ashe gets poisoned for a exactly duration seconds. More formally, an attack at second t will mean Ashe is poisoned during the inclusive time interval [t, t + duration - 1]. If Teemo attacks again before the poison effect ends, the timer for it is reset, and the poison effect will end duration seconds after the new attack. You are given a non-decreasing integer array timeSeries, where timeSeries[i] denotes that Teemo attacks Ashe at second timeSeries[i], and an integer duration. Return the total number of seconds that Ashe is poisoned. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "timeSeries = [1,4], duration = 2",
      "output": "4"
    },
    {
      "input": "timeSeries = [1,2], duration = 2",
      "output": "3"
    }
  ],
  "testcases": [
    {
      "input": "timeSeries = [1,4], duration = 2",
      "output": "4"
    },
    {
      "input": "timeSeries = [1,2], duration = 2",
      "output": "3"
    }
  ]
};

export default problem;
