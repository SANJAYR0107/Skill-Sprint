const problem = {
  "id": 396,
  "title": "Sliding Window Median",
  "slug": "sliding-window-median",
  "difficulty": "Hard",
  "topics": [
    "arrays",
    "hash"
  ],
  "statement": "The median is the middle value in an ordered integer list. If the size of the list is even, there is no middle value. So the median is the mean of the two middle values. You are given an integer array nums and an integer k. There is a sliding window of size k which is moving from the very left of the array to the very right. You can only see the k numbers in the window. Each time the sliding window moves right by one position. Return the median array for each window in the original array. Answers within 10-5 of the actual value will be accepted. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "nums = [1,3,-1,-3,5,3,6,7], k = 3",
      "output": "[1.00000,-1.00000,-1.00000,3.00000,5.00000,6.00000]"
    },
    {
      "input": "nums = [1,2,3,4,2,3,1,4,2], k = 3",
      "output": "[2.00000,3.00000,3.00000,3.00000,2.00000,3.00000,2.00000]"
    }
  ],
  "testcases": [
    {
      "input": "nums = [1,3,-1,-3,5,3,6,7], k = 3",
      "output": "[1.00000,-1.00000,-1.00000,3.00000,5.00000,6.00000]"
    },
    {
      "input": "nums = [1,2,3,4,2,3,1,4,2], k = 3",
      "output": "[2.00000,3.00000,3.00000,3.00000,2.00000,3.00000,2.00000]"
    }
  ]
};

export default problem;
