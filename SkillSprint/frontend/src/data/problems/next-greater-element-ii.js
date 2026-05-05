const problem = {
  "id": 414,
  "title": "Next Greater Element II",
  "slug": "next-greater-element-ii",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Given a circular integer array nums (i.e., the next element of nums[nums.length - 1] is nums[0]), return the next greater number for every element in nums. The next greater number of a number x is the first greater number to its traversing-order next in the array, which means you could search circularly to find its next greater number. If it doesn't exist, return -1 for this number. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [1,2,1]",
      "output": "[2,-1,2]"
    },
    {
      "input": "nums = [1,2,3,4,3]",
      "output": "[2,3,4,-1,4]"
    }
  ],
  "testcases": [
    {
      "input": "nums = [1,2,1]",
      "output": "[2,-1,2]"
    },
    {
      "input": "nums = [1,2,3,4,3]",
      "output": "[2,3,4,-1,4]"
    }
  ]
};

export default problem;
