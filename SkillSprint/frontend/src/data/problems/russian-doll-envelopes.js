const problem = {
  "id": 295,
  "title": "Russian Doll Envelopes",
  "slug": "russian-doll-envelopes",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "dp"
  ],
  "statement": "You are given a 2D array of integers envelopes where envelopes[i] = [wi, hi] represents the width and the height of an envelope. One envelope can fit into another if and only if both the width and height of one envelope are greater than the other envelope's width and height. Return the maximum number of envelopes you can Russian doll (i.e., put one inside the other). Note: You cannot rotate an envelope. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "envelopes = [[5,4],[6,4],[6,7],[2,3]]",
      "output": "3"
    },
    {
      "input": "envelopes = [[1,1],[1,1],[1,1]]",
      "output": "1"
    }
  ],
  "testcases": [
    {
      "input": "envelopes = [[5,4],[6,4],[6,7],[2,3]]",
      "output": "3"
    },
    {
      "input": "envelopes = [[1,1],[1,1],[1,1]]",
      "output": "1"
    }
  ]
};

export default problem;
