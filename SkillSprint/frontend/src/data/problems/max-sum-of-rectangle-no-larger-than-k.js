const problem = {
  "id": 298,
  "title": "Max Sum of Rectangle No Larger Than K",
  "slug": "max-sum-of-rectangle-no-larger-than-k",
  "difficulty": "Hard",
  "topics": [
    "arrays"
  ],
  "statement": "Given an m x n matrix matrix and an integer k, return the max sum of a rectangle in the matrix such that its sum is no larger than k. It is guaranteed that there will be a rectangle with a sum no larger than k. Example 1: Example 2: Constraints: Follow up: What if the number of rows is much larger than the number of columns?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "matrix = [[1,0,1],[0,-2,3]], k = 2",
      "output": "2"
    },
    {
      "input": "matrix = [[2,2,-1]], k = 3",
      "output": "3"
    }
  ],
  "testcases": [
    {
      "input": "matrix = [[1,0,1],[0,-2,3]], k = 2",
      "output": "2"
    },
    {
      "input": "matrix = [[2,2,-1]], k = 3",
      "output": "3"
    }
  ]
};

export default problem;
