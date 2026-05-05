const problem = {
  "id": 243,
  "title": "H-Index",
  "slug": "h-index",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Given an array of integers citations where citations[i] is the number of citations a researcher received for their ith paper, return the researcher's h-index. According to the definition of h-index on Wikipedia: The h-index is defined as the maximum value of h such that the given researcher has published at least h papers that have each been cited at least h times. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "citations = [3,0,6,1,5]",
      "output": "3"
    },
    {
      "input": "citations = [1,3,1]",
      "output": "1"
    }
  ],
  "testcases": [
    {
      "input": "citations = [3,0,6,1,5]",
      "output": "3"
    },
    {
      "input": "citations = [1,3,1]",
      "output": "1"
    }
  ]
};

export default problem;
