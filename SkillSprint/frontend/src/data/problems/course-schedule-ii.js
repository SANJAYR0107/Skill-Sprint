const problem = {
  "id": 202,
  "title": "Course Schedule II",
  "slug": "course-schedule-ii",
  "difficulty": "Medium",
  "topics": [
    "dfs",
    "bfs",
    "graphs"
  ],
  "statement": "There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai. Return the ordering of courses you should take to finish all courses. If there are many valid answers, return any of them. If it is impossible to finish all courses, return an empty array. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "numCourses = 2, prerequisites = [[1,0]]",
      "output": "[0,1]"
    },
    {
      "input": "numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]",
      "output": "[0,2,1,3]"
    },
    {
      "input": "numCourses = 1, prerequisites = []",
      "output": "[0]"
    }
  ],
  "testcases": [
    {
      "input": "numCourses = 2, prerequisites = [[1,0]]",
      "output": "[0,1]"
    },
    {
      "input": "numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]",
      "output": "[0,2,1,3]"
    },
    {
      "input": "numCourses = 1, prerequisites = []",
      "output": "[0]"
    }
  ]
};

export default problem;
