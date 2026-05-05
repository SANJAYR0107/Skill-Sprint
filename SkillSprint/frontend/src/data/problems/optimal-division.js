const problem = {
  "id": 452,
  "title": "Optimal Division",
  "slug": "optimal-division",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "math",
    "dp"
  ],
  "statement": "You are given an integer array nums. The adjacent integers in nums will perform the float division. However, you can add any number of parenthesis at any position to change the priority of operations. You want to add these parentheses such the value of the expression after the evaluation is maximum. Return the corresponding expression that has the maximum value in string format. Note: your expression should not contain redundant parenthesis. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [1000,100,10,2]",
      "output": "\"1000/(100/10/2)\""
    },
    {
      "input": "nums = [2,3,4]",
      "output": "\"2/(3/4)\""
    }
  ],
  "testcases": [
    {
      "input": "nums = [1000,100,10,2]",
      "output": "\"1000/(100/10/2)\""
    },
    {
      "input": "nums = [2,3,4]",
      "output": "\"2/(3/4)\""
    }
  ]
};

export default problem;
