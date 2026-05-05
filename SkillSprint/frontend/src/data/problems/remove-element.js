const problem = {
  "id": 27,
  "title": "Remove Element",
  "slug": "remove-element",
  "difficulty": "Easy",
  "topics": [
    "arrays"
  ],
  "statement": "Given an integer array nums and an integer val, remove all occurrences of val in nums in-place. The order of the elements may be changed. Then return the number of elements in nums which are not equal to val. Consider the number of elements in nums which are not equal to val be k, to get accepted, you need to do the following things: Custom Judge: The judge will test your solution with the following code: If all assertions pass, then your solution will be accepted. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [3,2,2,3], val = 3",
      "output": "2, nums = [2,2,_,_]"
    },
    {
      "input": "nums = [0,1,2,2,3,0,4,2], val = 2",
      "output": "5, nums = [0,1,4,0,3,_,_,_]"
    }
  ],
  "testcases": [
    {
      "input": "nums = [3,2,2,3], val = 3",
      "output": "2, nums = [2,2,_,_]"
    },
    {
      "input": "nums = [0,1,2,2,3,0,4,2], val = 2",
      "output": "5, nums = [0,1,4,0,3,_,_,_]"
    }
  ]
};

export default problem;
