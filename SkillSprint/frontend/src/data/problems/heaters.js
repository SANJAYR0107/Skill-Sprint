const problem = {
  "id": 391,
  "title": "Heaters",
  "slug": "heaters",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Winter is coming! During the contest, your first job is to design a standard heater with a fixed warm radius to warm all the houses. Every house can be warmed, as long as the house is within the heater's warm radius range. Given the positions of houses and heaters on a horizontal line, return the minimum radius standard of heaters so that those heaters could cover all houses. Notice that all the heaters follow your radius standard, and the warm radius will the same. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "houses = [1,2,3], heaters = [2]",
      "output": "1"
    },
    {
      "input": "houses = [1,2,3,4], heaters = [1,4]",
      "output": "1"
    },
    {
      "input": "houses = [1,5], heaters = [2]",
      "output": "3"
    }
  ],
  "testcases": [
    {
      "input": "houses = [1,2,3], heaters = [2]",
      "output": "1"
    },
    {
      "input": "houses = [1,2,3,4], heaters = [1,4]",
      "output": "1"
    },
    {
      "input": "houses = [1,5], heaters = [2]",
      "output": "3"
    }
  ]
};

export default problem;
