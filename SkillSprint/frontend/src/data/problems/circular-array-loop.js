const problem = {
  "id": 376,
  "title": "Circular Array Loop",
  "slug": "circular-array-loop",
  "difficulty": "Medium",
  "topics": [
    "arrays",
    "hash"
  ],
  "statement": "You are playing a game involving a circular array of non-zero integers nums. Each nums[i] denotes the number of indices forward/backward you must move if you are located at index i: Since the array is circular, you may assume that moving forward from the last element puts you on the first element, and moving backwards from the first element puts you on the last element. A cycle in the array consists of a sequence of indices seq of length k where: Return true if there is a cycle in nums, or false otherwise. Example 1: Example 2: Example 3: Constraints: Follow up: Could you solve it in O(n) time complexity and O(1) extra space complexity?",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [2,-1,1,2,2]",
      "output": "true"
    },
    {
      "input": "nums = [-1,-2,-3,-4,-5,6]",
      "output": "false"
    },
    {
      "input": "nums = [1,-1,5,1,4]",
      "output": "true"
    }
  ],
  "testcases": [
    {
      "input": "nums = [2,-1,1,2,2]",
      "output": "true"
    },
    {
      "input": "nums = [-1,-2,-3,-4,-5,6]",
      "output": "false"
    },
    {
      "input": "nums = [1,-1,5,1,4]",
      "output": "true"
    }
  ]
};

export default problem;
