const problem = {
  "id": 416,
  "title": "Relative Ranks",
  "slug": "relative-ranks",
  "difficulty": "Easy",
  "topics": [
    "arrays"
  ],
  "statement": "You are given an integer array score of size n, where score[i] is the score of the ith athlete in a competition. All the scores are guaranteed to be unique. The athletes are placed based on their scores, where the 1st place athlete has the highest score, the 2nd place athlete has the 2nd highest score, and so on. The placement of each athlete determines their rank: Return an array answer of size n where answer[i] is the rank of the ith athlete. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "score = [5,4,3,2,1]",
      "output": "[\"Gold Medal\",\"Silver Medal\",\"Bronze Medal\",\"4\",\"5\"]"
    },
    {
      "input": "score = [10,3,8,9,4]",
      "output": "[\"Gold Medal\",\"5\",\"Bronze Medal\",\"Silver Medal\",\"4\"]"
    }
  ],
  "testcases": [
    {
      "input": "score = [5,4,3,2,1]",
      "output": "[\"Gold Medal\",\"Silver Medal\",\"Bronze Medal\",\"4\",\"5\"]"
    },
    {
      "input": "score = [10,3,8,9,4]",
      "output": "[\"Gold Medal\",\"5\",\"Bronze Medal\",\"Silver Medal\",\"4\"]"
    }
  ]
};

export default problem;
