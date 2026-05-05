const problem = {
  "id": 26,
  "title": "Remove Duplicates from Sorted Array",
  "slug": "remove-duplicates-from-sorted-array",
  "difficulty": "Easy",
  "topics": [
    "arrays"
  ],
  "statement": "Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same. Then return the number of unique elements in nums. Consider the number of unique elements of nums to be k, to get accepted, you need to do the following things: Custom Judge: The judge will test your solution with the following code: If all assertions pass, then your solution will be accepted. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [1,1,2]",
      "output": "2, nums = [1,2,_]"
    },
    {
      "input": "nums = [0,0,1,1,1,2,2,3,3,4]",
      "output": "5, nums = [0,1,2,3,4,_,_,_,_,_]"
    }
  ],
  "testcases": [
    {
      "input": "nums = [1,1,2]",
      "output": "2, nums = [1,2,_]"
    },
    {
      "input": "nums = [0,0,1,1,1,2,2,3,3,4]",
      "output": "5, nums = [0,1,2,3,4,_,_,_,_,_]"
    }
  ]
};

export default problem;
