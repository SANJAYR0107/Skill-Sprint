const problem = {
  "id": 387,
  "title": "Implement Rand10() Using Rand7()",
  "slug": "implement-rand10-using-rand7",
  "difficulty": "Medium",
  "topics": [
    "math"
  ],
  "statement": "Given the API rand7() that generates a uniform random integer in the range [1, 7], write a function rand10() that generates a uniform random integer in the range [1, 10]. You can only call the API rand7(), and you shouldn't call any other API. Please do not use a language's built-in random API. Each test case will have one internal argument n, the number of times that your implemented function rand10() will be called while testing. Note that this is not an argument passed to rand10(). Example 1: Example 2: Example 3: Constraints: Follow up:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "n = 1",
      "output": "[2]"
    },
    {
      "input": "n = 2",
      "output": "[2,8]"
    },
    {
      "input": "n = 3",
      "output": "[3,8,10]"
    }
  ],
  "testcases": [
    {
      "input": "n = 1",
      "output": "[2]"
    },
    {
      "input": "n = 2",
      "output": "[2,8]"
    },
    {
      "input": "n = 3",
      "output": "[3,8,10]"
    }
  ]
};

export default problem;
