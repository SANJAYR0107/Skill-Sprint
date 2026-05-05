const problem = {
  "id": 80,
  "title": "Remove Duplicates from Sorted Array II",
  "slug": "remove-duplicates-from-sorted-array-ii",
  "difficulty": "Medium",
  "topics": [
    "arrays"
  ],
  "statement": "Given an integer array nums sorted in non-decreasing order, remove some duplicates in-place such that each unique element appears at most twice. The relative order of the elements should be kept the same. Since it is impossible to change the length of the array in some languages, you must instead have the result be placed in the first part of the array nums. More formally, if there are k elements after removing the duplicates, then the first k elements of nums should hold the final result. It does not matter what you leave beyond the first k elements. Return k after placing the final result in the first k slots of nums. Do not allocate extra space for another array. You must do this by modifying the input array in-place with O(1) extra memory. Custom Judge: The judge will test your solution with the following code: If all assertions pass, then your solution will be accepted. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [1,1,1,2,2,3]",
      "output": "5, nums = [1,1,2,2,3,_]"
    },
    {
      "input": "nums = [0,0,1,1,1,1,2,3,3]",
      "output": "7, nums = [0,0,1,1,2,3,3,_,_]"
    }
  ],
  "testcases": [
    {
      "input": "nums = [1,1,1,2,2,3]",
      "output": "5, nums = [1,1,2,2,3,_]"
    },
    {
      "input": "nums = [0,0,1,1,1,1,2,3,3]",
      "output": "7, nums = [0,0,1,1,2,3,3,_,_]"
    }
  ]
};

export default problem;
