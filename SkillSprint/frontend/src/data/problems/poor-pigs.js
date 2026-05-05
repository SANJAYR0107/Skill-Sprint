const problem = {
  "id": 377,
  "title": "Poor Pigs",
  "slug": "poor-pigs",
  "difficulty": "Hard",
  "topics": [
    "math",
    "dp"
  ],
  "statement": "There are buckets buckets of liquid, where exactly one of the buckets is poisonous. To figure out which one is poisonous, you feed some number of (poor) pigs the liquid to see whether they will die or not. Unfortunately, you only have minutesToTest minutes to determine which bucket is poisonous. You can feed the pigs according to these steps: Given buckets, minutesToDie, and minutesToTest, return the minimum number of pigs needed to figure out which bucket is poisonous within the allotted time. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "buckets = 4, minutesToDie = 15, minutesToTest = 15",
      "output": "2"
    },
    {
      "input": "buckets = 4, minutesToDie = 15, minutesToTest = 30",
      "output": "2"
    }
  ],
  "testcases": [
    {
      "input": "buckets = 4, minutesToDie = 15, minutesToTest = 15",
      "output": "2"
    },
    {
      "input": "buckets = 4, minutesToDie = 15, minutesToTest = 30",
      "output": "2"
    }
  ]
};

export default problem;
