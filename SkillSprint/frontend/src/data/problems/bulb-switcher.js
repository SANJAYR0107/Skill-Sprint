const problem = {
  "id": 270,
  "title": "Bulb Switcher",
  "slug": "bulb-switcher",
  "difficulty": "Medium",
  "topics": [
    "math"
  ],
  "statement": "There are n bulbs that are initially off. You first turn on all the bulbs, then you turn off every second bulb. On the third round, you toggle every third bulb (turning on if it's off or turning off if it's on). For the ith round, you toggle every i bulb. For the nth round, you only toggle the last bulb. Return the number of bulbs that are on after n rounds. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "n = 3",
      "output": "1"
    },
    {
      "input": "n = 0",
      "output": "0"
    },
    {
      "input": "n = 1",
      "output": "1"
    }
  ],
  "testcases": [
    {
      "input": "n = 3",
      "output": "1"
    },
    {
      "input": "n = 0",
      "output": "0"
    },
    {
      "input": "n = 1",
      "output": "1"
    }
  ]
};

export default problem;
