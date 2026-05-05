const problem = {
  "id": 374,
  "title": "Assign Cookies",
  "slug": "assign-cookies",
  "difficulty": "Easy",
  "topics": [
    "arrays",
    "greedy"
  ],
  "statement": "Assume you are an awesome parent and want to give your children some cookies. But, you should give each child at most one cookie. Each child i has a greed factor g[i], which is the minimum size of a cookie that the child will be content with; and each cookie j has a size s[j]. If s[j] >= g[i], we can assign the cookie j to the child i, and the child i will be content. Your goal is to maximize the number of your content children and output the maximum number. Example 1: Example 2: Constraints: Note: This question is the same as 2410: Maximum Matching of Players With Trainers.",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "g = [1,2,3], s = [1,1]",
      "output": "1"
    },
    {
      "input": "g = [1,2], s = [1,2,3]",
      "output": "2"
    }
  ],
  "testcases": [
    {
      "input": "g = [1,2,3], s = [1,1]",
      "output": "1"
    },
    {
      "input": "g = [1,2], s = [1,2,3]",
      "output": "2"
    }
  ]
};

export default problem;
