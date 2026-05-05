const problem = {
  "id": 467,
  "title": "Distribute Candies",
  "slug": "distribute-candies",
  "difficulty": "Easy",
  "topics": [
    "arrays",
    "hash"
  ],
  "statement": "Alice has n candies, where the ith candy is of type candyType[i]. Alice noticed that she started to gain weight, so she visited a doctor. The doctor advised Alice to only eat n / 2 of the candies she has (n is always even). Alice likes her candies very much, and she wants to eat the maximum number of different types of candies while still following the doctor's advice. Given the integer array candyType of length n, return the maximum number of different types of candies she can eat if she only eats n / 2 of them. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "candyType = [1,1,2,2,3,3]",
      "output": "3"
    },
    {
      "input": "candyType = [1,1,2,3]",
      "output": "2"
    },
    {
      "input": "candyType = [6,6,6,6]",
      "output": "1"
    }
  ],
  "testcases": [
    {
      "input": "candyType = [1,1,2,2,3,3]",
      "output": "3"
    },
    {
      "input": "candyType = [1,1,2,3]",
      "output": "2"
    },
    {
      "input": "candyType = [6,6,6,6]",
      "output": "1"
    }
  ]
};

export default problem;
