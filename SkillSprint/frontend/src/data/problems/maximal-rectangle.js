const problem = {
  "id": 85,
  "title": "Maximal Rectangle",
  "slug": "maximal-rectangle",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "dp"
  ],
  "statement": "Given a rows x cols binary matrix filled with 0's and 1's, find the largest rectangle containing only 1's and return its area. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "matrix = [[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]",
      "output": "6"
    },
    {
      "input": "matrix = [[\"0\"]]",
      "output": "0"
    },
    {
      "input": "matrix = [[\"1\"]]",
      "output": "1"
    }
  ],
  "testcases": [
    {
      "input": "matrix = [[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]",
      "output": "6"
    },
    {
      "input": "matrix = [[\"0\"]]",
      "output": "0"
    },
    {
      "input": "matrix = [[\"1\"]]",
      "output": "1"
    }
  ]
};

export default problem;
