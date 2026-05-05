const problem = {
  "id": 425,
  "title": "Super Washing Machines",
  "slug": "super-washing-machines",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "greedy"
  ],
  "statement": "You have n super washing machines on a line. Initially, each washing machine has some dresses or is empty. For each move, you could choose any m (1 <= m <= n) washing machines, and pass one dress of each washing machine to one of its adjacent washing machines at the same time. Given an integer array machines representing the number of dresses in each washing machine from left to right on the line, return the minimum number of moves to make all the washing machines have the same number of dresses. If it is not possible to do it, return -1. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "machines = [1,0,5]",
      "output": "3"
    },
    {
      "input": "machines = [0,3,0]",
      "output": "2"
    },
    {
      "input": "machines = [0,2,0]",
      "output": "-1"
    }
  ],
  "testcases": [
    {
      "input": "machines = [1,0,5]",
      "output": "3"
    },
    {
      "input": "machines = [0,3,0]",
      "output": "2"
    },
    {
      "input": "machines = [0,2,0]",
      "output": "-1"
    }
  ]
};

export default problem;
