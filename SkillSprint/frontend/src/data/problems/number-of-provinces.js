const problem = {
  "id": 448,
  "title": "Number of Provinces",
  "slug": "number-of-provinces",
  "difficulty": "Medium",
  "topics": [
    "dfs",
    "bfs",
    "graphs"
  ],
  "statement": "There are n cities. Some of them are connected, while some are not. If city a is connected directly with city b, and city b is connected directly with city c, then city a is connected indirectly with city c. A province is a group of directly or indirectly connected cities and no other cities outside of the group. You are given an n x n matrix isConnected where isConnected[i][j] = 1 if the ith city and the jth city are directly connected, and isConnected[i][j] = 0 otherwise. Return the total number of provinces. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "isConnected = [[1,1,0],[1,1,0],[0,0,1]]",
      "output": "2"
    },
    {
      "input": "isConnected = [[1,0,0],[0,1,0],[0,0,1]]",
      "output": "3"
    }
  ],
  "testcases": [
    {
      "input": "isConnected = [[1,1,0],[1,1,0],[0,0,1]]",
      "output": "2"
    },
    {
      "input": "isConnected = [[1,0,0],[0,1,0],[0,0,1]]",
      "output": "3"
    }
  ]
};

export default problem;
