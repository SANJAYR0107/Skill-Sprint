const problem = {
  "id": 199,
  "title": "Course Schedule",
  "slug": "course-schedule",
  "difficulty": "Medium",
  "topics": [
    "dfs",
    "bfs",
    "graphs"
  ],
  "statement": "There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai. Return true if you can finish all courses. Otherwise, return false. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "numCourses = 2, prerequisites = [[1,0]]",
      "output": "true"
    },
    {
      "input": "numCourses = 2, prerequisites = [[1,0],[0,1]]",
      "output": "false"
    }
  ],
  "testcases": [
    {
      "input": "numCourses = 2, prerequisites = [[1,0]]",
      "output": "true"
    },
    {
      "input": "numCourses = 2, prerequisites = [[1,0],[0,1]]",
      "output": "false"
    }
  ]
};

export default problem;
