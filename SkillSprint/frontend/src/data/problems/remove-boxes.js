const problem = {
  "id": 447,
  "title": "Remove Boxes",
  "slug": "remove-boxes",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "dp"
  ],
  "statement": "You are given several boxes with different colors represented by different positive numbers. You may experience several rounds to remove boxes until there is no box left. Each time you can choose some continuous boxes with the same color (i.e., composed of k boxes, k >= 1), remove them and get k * k points. Return the maximum points you can get. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "boxes = [1,3,2,2,2,3,4,3,1]",
      "output": "23"
    },
    {
      "input": "boxes = [1,1,1]",
      "output": "9"
    },
    {
      "input": "boxes = [1]",
      "output": "1"
    }
  ],
  "testcases": [
    {
      "input": "boxes = [1,3,2,2,2,3,4,3,1]",
      "output": "23"
    },
    {
      "input": "boxes = [1,1,1]",
      "output": "9"
    },
    {
      "input": "boxes = [1]",
      "output": "1"
    }
  ]
};

export default problem;
