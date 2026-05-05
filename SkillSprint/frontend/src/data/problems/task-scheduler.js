const problem = {
  "id": 499,
  "title": "Task Scheduler",
  "slug": "task-scheduler",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "hash",
    "greedy"
  ],
  "statement": "You are given an array of CPU tasks, each labeled with a letter from A to Z, and a number n. Each CPU interval can be idle or allow the completion of one task. Tasks can be completed in any order, but there's a constraint: there has to be a gap of at least n intervals between two tasks with the same label. Return the minimum number of CPU intervals required to complete all tasks. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "tasks = [\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"], n = 2",
      "output": "8"
    },
    {
      "input": "tasks = [\"A\",\"C\",\"A\",\"B\",\"D\",\"B\"], n = 1",
      "output": "6"
    },
    {
      "input": "tasks = [\"A\",\"A\",\"A\", \"B\",\"B\",\"B\"], n = 3",
      "output": "10"
    }
  ],
  "testcases": [
    {
      "input": "tasks = [\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"], n = 2",
      "output": "8"
    },
    {
      "input": "tasks = [\"A\",\"C\",\"A\",\"B\",\"D\",\"B\"], n = 1",
      "output": "6"
    },
    {
      "input": "tasks = [\"A\",\"A\",\"A\", \"B\",\"B\",\"B\"], n = 3",
      "output": "10"
    }
  ]
};

export default problem;
