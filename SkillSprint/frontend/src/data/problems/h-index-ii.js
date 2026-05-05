const problem = {
  "id": 244,
  "title": "H-Index II",
  "slug": "h-index-ii",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Given an array of integers citations where citations[i] is the number of citations a researcher received for their ith paper and citations is sorted in non-descending order, return the researcher's h-index. According to the definition of h-index on Wikipedia: The h-index is defined as the maximum value of h such that the given researcher has published at least h papers that have each been cited at least h times. You must write an algorithm that runs in logarithmic time. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "citations = [0,1,3,5,6]",
      "output": "3"
    },
    {
      "input": "citations = [1,2,100]",
      "output": "2"
    }
  ],
  "testcases": [
    {
      "input": "citations = [0,1,3,5,6]",
      "output": "3"
    },
    {
      "input": "citations = [1,2,100]",
      "output": "2"
    }
  ]
};

export default problem;
