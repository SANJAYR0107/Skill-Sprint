const problem = {
  "id": 134,
  "title": "Gas Station",
  "slug": "gas-station",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "greedy"
  ],
  "statement": "There are n gas stations along a circular route, where the amount of gas at the ith station is gas[i]. You have a car with an unlimited gas tank and it costs cost[i] of gas to travel from the ith station to its next (i + 1)th station. You begin the journey with an empty tank at one of the gas stations. Given two integer arrays gas and cost, return the starting gas station's index if you can travel around the circuit once in the clockwise direction, otherwise return -1. If there exists a solution, it is guaranteed to be unique. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
      "output": "3"
    },
    {
      "input": "gas = [2,3,4], cost = [3,4,3]",
      "output": "-1"
    }
  ],
  "testcases": [
    {
      "input": "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
      "output": "3"
    },
    {
      "input": "gas = [2,3,4], cost = [3,4,3]",
      "output": "-1"
    }
  ]
};

export default problem;
