const problem = {
  "id": 336,
  "title": "Queue Reconstruction by Height",
  "slug": "queue-reconstruction-by-height",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "You are given an array of people, people, which are the attributes of some people in a queue (not necessarily in order). Each people[i] = [hi, ki] represents the ith person of height hi with exactly ki other people in front who have a height greater than or equal to hi. Reconstruct and return the queue that is represented by the input array people. The returned queue should be formatted as an array queue, where queue[j] = [hj, kj] is the attributes of the jth person in the queue (queue[0] is the person at the front of the queue). Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "people = [[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]",
      "output": "[[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]"
    },
    {
      "input": "people = [[6,0],[5,0],[4,0],[3,2],[2,2],[1,4]]",
      "output": "[[4,0],[5,0],[2,2],[3,2],[1,4],[6,0]]"
    }
  ],
  "testcases": [
    {
      "input": "people = [[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]",
      "output": "[[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]"
    },
    {
      "input": "people = [[6,0],[5,0],[4,0],[3,2],[2,2],[1,4]]",
      "output": "[[4,0],[5,0],[2,2],[3,2],[1,4],[6,0]]"
    }
  ]
};

export default problem;
