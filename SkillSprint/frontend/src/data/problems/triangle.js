const problem = {
  "id": 120,
  "title": "Triangle",
  "slug": "triangle",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "dp"
  ],
  "statement": "Given a triangle array, return the minimum path sum from top to bottom. For each step, you may move to an adjacent number of the row below. More formally, if you are on index i on the current row, you may move to either index i or index i + 1 on the next row. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]",
      "output": "11"
    },
    {
      "input": "triangle = [[-10]]",
      "output": "-10"
    }
  ],
  "testcases": [
    {
      "input": "triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]",
      "output": "11"
    },
    {
      "input": "triangle = [[-10]]",
      "output": "-10"
    }
  ]
};

export default problem;
