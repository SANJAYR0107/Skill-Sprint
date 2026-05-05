const mockProblems = [
  {
    "id": 1,
    "title": "Two Sum",
    "slug": "two-sum",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [2,7,11,15], target = 9",
        "output": "[0,1]"
      },
      {
        "input": "nums = [3,2,4], target = 6",
        "output": "[1,2]"
      },
      {
        "input": "nums = [3,3], target = 6",
        "output": "[0,1]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [2,7,11,15], target = 9",
        "output": "[0,1]"
      },
      {
        "input": "nums = [3,2,4], target = 6",
        "output": "[1,2]"
      },
      {
        "input": "nums = [3,3], target = 6",
        "output": "[0,1]"
      }
    ]
  },
  {
    "id": 2,
    "title": "Add Two Numbers",
    "slug": "add-two-numbers",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list. You may assume the two numbers do not contain any leading zero, except the number 0 itself. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "l1 = [2,4,3], l2 = [5,6,4]",
        "output": "[7,0,8]"
      },
      {
        "input": "l1 = [0], l2 = [0]",
        "output": "[0]"
      },
      {
        "input": "l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]",
        "output": "[8,9,9,9,0,0,0,1]"
      }
    ],
    "testcases": [
      {
        "input": "l1 = [2,4,3], l2 = [5,6,4]",
        "output": "[7,0,8]"
      },
      {
        "input": "l1 = [0], l2 = [0]",
        "output": "[0]"
      },
      {
        "input": "l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]",
        "output": "[8,9,9,9,0,0,0,1]"
      }
    ]
  },
  {
    "id": 3,
    "title": "Longest Substring Without Repeating Characters",
    "slug": "longest-substring-without-repeating-characters",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "Given a string s, find the length of the longest substring without duplicate characters. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"abcabcbb\"",
        "output": "3"
      },
      {
        "input": "s = \"bbbbb\"",
        "output": "1"
      },
      {
        "input": "s = \"pwwkew\"",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "s = \"abcabcbb\"",
        "output": "3"
      },
      {
        "input": "s = \"bbbbb\"",
        "output": "1"
      },
      {
        "input": "s = \"pwwkew\"",
        "output": "3"
      }
    ]
  },
  {
    "id": 4,
    "title": "Median of Two Sorted Arrays",
    "slug": "median-of-two-sorted-arrays",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)). Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums1 = [1,3], nums2 = [2]",
        "output": "2.00000"
      },
      {
        "input": "nums1 = [1,2], nums2 = [3,4]",
        "output": "2.50000"
      }
    ],
    "testcases": [
      {
        "input": "nums1 = [1,3], nums2 = [2]",
        "output": "2.00000"
      },
      {
        "input": "nums1 = [1,2], nums2 = [3,4]",
        "output": "2.50000"
      }
    ]
  },
  {
    "id": 5,
    "title": "Longest Palindromic Substring",
    "slug": "longest-palindromic-substring",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "Given a string s, return the longest palindromic substring in s. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"babad\"",
        "output": "\"bab\""
      },
      {
        "input": "s = \"cbbd\"",
        "output": "\"bb\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"babad\"",
        "output": "\"bab\""
      },
      {
        "input": "s = \"cbbd\"",
        "output": "\"bb\""
      }
    ]
  },
  {
    "id": 6,
    "title": "Zigzag Conversion",
    "slug": "zigzag-conversion",
    "difficulty": "Medium",
    "topics": [
      "strings"
    ],
    "statement": "The string \"PAYPALISHIRING\" is written in a zigzag pattern on a given number of rows like this: (you may want to display this pattern in a fixed font for better legibility) And then read line by line: \"PAHNAPLSIIGYIR\" Write the code that will take a string and make this conversion given a number of rows: Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"PAYPALISHIRING\", numRows = 3",
        "output": "\"PAHNAPLSIIGYIR\""
      },
      {
        "input": "s = \"PAYPALISHIRING\", numRows = 4",
        "output": "\"PINALSIGYAHRPI\""
      },
      {
        "input": "s = \"A\", numRows = 1",
        "output": "\"A\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"PAYPALISHIRING\", numRows = 3",
        "output": "\"PAHNAPLSIIGYIR\""
      },
      {
        "input": "s = \"PAYPALISHIRING\", numRows = 4",
        "output": "\"PINALSIGYAHRPI\""
      },
      {
        "input": "s = \"A\", numRows = 1",
        "output": "\"A\""
      }
    ]
  },
  {
    "id": 7,
    "title": "Reverse Integer",
    "slug": "reverse-integer",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "Given a signed 32-bit integer x, return x with its digits reversed. If reversing x causes the value to go outside the signed 32-bit integer range [-231, 231 - 1], then return 0. Assume the environment does not allow you to store 64-bit integers (signed or unsigned). Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "x = 123",
        "output": "321"
      },
      {
        "input": "x = -123",
        "output": "-321"
      },
      {
        "input": "x = 120",
        "output": "21"
      }
    ],
    "testcases": [
      {
        "input": "x = 123",
        "output": "321"
      },
      {
        "input": "x = -123",
        "output": "-321"
      },
      {
        "input": "x = 120",
        "output": "21"
      }
    ]
  },
  {
    "id": 8,
    "title": "String to Integer (atoi)",
    "slug": "string-to-integer-atoi",
    "difficulty": "Medium",
    "topics": [
      "strings"
    ],
    "statement": "Implement the myAtoi(string s) function, which converts a string to a 32-bit signed integer. The algorithm for myAtoi(string s) is as follows: Return the integer as the final result. Example 1: Example 2: Example 3: Example 4: Example 5: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 9,
    "title": "Palindrome Number",
    "slug": "palindrome-number",
    "difficulty": "Easy",
    "topics": [
      "math"
    ],
    "statement": "Given an integer x, return true if x is a palindrome, and false otherwise. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "x = 121",
        "output": "true"
      },
      {
        "input": "x = -121",
        "output": "false"
      },
      {
        "input": "x = 10",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "x = 121",
        "output": "true"
      },
      {
        "input": "x = -121",
        "output": "false"
      },
      {
        "input": "x = 10",
        "output": "false"
      }
    ]
  },
  {
    "id": 10,
    "title": "Regular Expression Matching",
    "slug": "regular-expression-matching",
    "difficulty": "Hard",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "Given an input string s and a pattern p, implement regular expression matching with support for '.' and '*' where: The matching should cover the entire input string (not partial). Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"aa\", p = \"a\"",
        "output": "false"
      },
      {
        "input": "s = \"aa\", p = \"a*\"",
        "output": "true"
      },
      {
        "input": "s = \"ab\", p = \".*\"",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "s = \"aa\", p = \"a\"",
        "output": "false"
      },
      {
        "input": "s = \"aa\", p = \"a*\"",
        "output": "true"
      },
      {
        "input": "s = \"ab\", p = \".*\"",
        "output": "true"
      }
    ]
  },
  {
    "id": 11,
    "title": "Container With Most Water",
    "slug": "container-with-most-water",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store. Notice that you may not slant the container. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "height = [1,8,6,2,5,4,8,3,7]",
        "output": "49"
      },
      {
        "input": "height = [1,1]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "height = [1,8,6,2,5,4,8,3,7]",
        "output": "49"
      },
      {
        "input": "height = [1,1]",
        "output": "1"
      }
    ]
  },
  {
    "id": 12,
    "title": "Integer to Roman",
    "slug": "integer-to-roman",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "math",
      "strings"
    ],
    "statement": "Seven different symbols represent Roman numerals with the following values: Roman numerals are formed by appending the conversions of decimal place values from highest to lowest. Converting a decimal place value into a Roman numeral has the following rules: Given an integer, convert it to a Roman numeral. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 13,
    "title": "Roman to Integer",
    "slug": "roman-to-integer",
    "difficulty": "Easy",
    "topics": [
      "hash",
      "math",
      "strings"
    ],
    "statement": "Roman numerals are represented by seven different symbols: I, V, X, L, C, D and M. For example, 2 is written as II in Roman numeral, just two ones added together. 12 is written as XII, which is simply X + II. The number 27 is written as XXVII, which is XX + V + II. Roman numerals are usually written largest to smallest from left to right. However, the numeral for four is not IIII. Instead, the number four is written as IV. Because the one is before the five we subtract it making four. The same principle applies to the number nine, which is written as IX. There are six instances where subtraction is used: Given a roman numeral, convert it to an integer. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"III\"",
        "output": "3"
      },
      {
        "input": "s = \"LVIII\"",
        "output": "58"
      },
      {
        "input": "s = \"MCMXCIV\"",
        "output": "1994"
      }
    ],
    "testcases": [
      {
        "input": "s = \"III\"",
        "output": "3"
      },
      {
        "input": "s = \"LVIII\"",
        "output": "58"
      },
      {
        "input": "s = \"MCMXCIV\"",
        "output": "1994"
      }
    ]
  },
  {
    "id": 14,
    "title": "Longest Common Prefix",
    "slug": "longest-common-prefix",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "strings"
    ],
    "statement": "Write a function to find the longest common prefix string amongst an array of strings. If there is no common prefix, return an empty string \"\". Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "strs = [\"flower\",\"flow\",\"flight\"]",
        "output": "\"fl\""
      },
      {
        "input": "strs = [\"dog\",\"racecar\",\"car\"]",
        "output": "\"\""
      }
    ],
    "testcases": [
      {
        "input": "strs = [\"flower\",\"flow\",\"flight\"]",
        "output": "\"fl\""
      },
      {
        "input": "strs = [\"dog\",\"racecar\",\"car\"]",
        "output": "\"\""
      }
    ]
  },
  {
    "id": 15,
    "title": "3Sum",
    "slug": "3sum",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0. Notice that the solution set must not contain duplicate triplets. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [-1,0,1,2,-1,-4]",
        "output": "[[-1,-1,2],[-1,0,1]]"
      },
      {
        "input": "nums = [0,1,1]",
        "output": "[]"
      },
      {
        "input": "nums = [0,0,0]",
        "output": "[[0,0,0]]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [-1,0,1,2,-1,-4]",
        "output": "[[-1,-1,2],[-1,0,1]]"
      },
      {
        "input": "nums = [0,1,1]",
        "output": "[]"
      },
      {
        "input": "nums = [0,0,0]",
        "output": "[[0,0,0]]"
      }
    ]
  },
  {
    "id": 16,
    "title": "3Sum Closest",
    "slug": "3sum-closest",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums of length n and an integer target, find three integers in nums such that the sum is closest to target. Return the sum of the three integers. You may assume that each input would have exactly one solution. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [-1,2,1,-4], target = 1",
        "output": "2"
      },
      {
        "input": "nums = [0,0,0], target = 1",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "nums = [-1,2,1,-4], target = 1",
        "output": "2"
      },
      {
        "input": "nums = [0,0,0], target = 1",
        "output": "0"
      }
    ]
  },
  {
    "id": 17,
    "title": "Letter Combinations of a Phone Number",
    "slug": "letter-combinations-of-a-phone-number",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent. Return the answer in any order. A mapping of digits to letters (just like on the telephone buttons) is given below. Note that 1 does not map to any letters. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "digits = \"23\"",
        "output": "[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]"
      },
      {
        "input": "digits = \"\"",
        "output": "[]"
      },
      {
        "input": "digits = \"2\"",
        "output": "[\"a\",\"b\",\"c\"]"
      }
    ],
    "testcases": [
      {
        "input": "digits = \"23\"",
        "output": "[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]"
      },
      {
        "input": "digits = \"\"",
        "output": "[]"
      },
      {
        "input": "digits = \"2\"",
        "output": "[\"a\",\"b\",\"c\"]"
      }
    ]
  },
  {
    "id": 18,
    "title": "4Sum",
    "slug": "4sum",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an array nums of n integers, return an array of all the unique quadruplets [nums[a], nums[b], nums[c], nums[d]] such that: You may return the answer in any order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,0,-1,0,-2,2], target = 0",
        "output": "[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]"
      },
      {
        "input": "nums = [2,2,2,2,2], target = 8",
        "output": "[[2,2,2,2]]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,0,-1,0,-2,2], target = 0",
        "output": "[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]"
      },
      {
        "input": "nums = [2,2,2,2,2], target = 8",
        "output": "[[2,2,2,2]]"
      }
    ]
  },
  {
    "id": 19,
    "title": "Remove Nth Node From End of List",
    "slug": "remove-nth-node-from-end-of-list",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given the head of a linked list, remove the nth node from the end of the list and return its head. Example 1: Example 2: Example 3: Constraints: Follow up: Could you do this in one pass?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5], n = 2",
        "output": "[1,2,3,5]"
      },
      {
        "input": "head = [1], n = 1",
        "output": "[]"
      },
      {
        "input": "head = [1,2], n = 1",
        "output": "[1]"
      }
    ],
    "testcases": [
      {
        "input": "head = [1,2,3,4,5], n = 2",
        "output": "[1,2,3,5]"
      },
      {
        "input": "head = [1], n = 1",
        "output": "[]"
      },
      {
        "input": "head = [1,2], n = 1",
        "output": "[1]"
      }
    ]
  },
  {
    "id": 20,
    "title": "Valid Parentheses",
    "slug": "valid-parentheses",
    "difficulty": "Easy",
    "topics": [
      "strings"
    ],
    "statement": "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if: Example 1: Example 2: Example 3: Example 4: Example 5: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"()\"",
        "output": "true"
      },
      {
        "input": "s = \"()[]{}\"",
        "output": "true"
      },
      {
        "input": "s = \"(]\"",
        "output": "false"
      },
      {
        "input": "s = \"([])\"",
        "output": "true"
      },
      {
        "input": "s = \"([)]\"",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "s = \"()\"",
        "output": "true"
      },
      {
        "input": "s = \"()[]{}\"",
        "output": "true"
      },
      {
        "input": "s = \"(]\"",
        "output": "false"
      },
      {
        "input": "s = \"([])\"",
        "output": "true"
      },
      {
        "input": "s = \"([)]\"",
        "output": "false"
      }
    ]
  },
  {
    "id": 21,
    "title": "Merge Two Sorted Lists",
    "slug": "merge-two-sorted-lists",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists. Return the head of the merged linked list. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "list1 = [1,2,4], list2 = [1,3,4]",
        "output": "[1,1,2,3,4,4]"
      },
      {
        "input": "list1 = [], list2 = []",
        "output": "[]"
      },
      {
        "input": "list1 = [], list2 = [0]",
        "output": "[0]"
      }
    ],
    "testcases": [
      {
        "input": "list1 = [1,2,4], list2 = [1,3,4]",
        "output": "[1,1,2,3,4,4]"
      },
      {
        "input": "list1 = [], list2 = []",
        "output": "[]"
      },
      {
        "input": "list1 = [], list2 = [0]",
        "output": "[0]"
      }
    ]
  },
  {
    "id": 22,
    "title": "Generate Parentheses",
    "slug": "generate-parentheses",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 3",
        "output": "[\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]"
      },
      {
        "input": "n = 1",
        "output": "[\"()\"]"
      }
    ],
    "testcases": [
      {
        "input": "n = 3",
        "output": "[\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]"
      },
      {
        "input": "n = 1",
        "output": "[\"()\"]"
      }
    ]
  },
  {
    "id": 23,
    "title": "Merge k Sorted Lists",
    "slug": "merge-k-sorted-lists",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "lists = [[1,4,5],[1,3,4],[2,6]]",
        "output": "[1,1,2,3,4,4,5,6]"
      },
      {
        "input": "lists = []",
        "output": "[]"
      },
      {
        "input": "lists = [[]]",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "lists = [[1,4,5],[1,3,4],[2,6]]",
        "output": "[1,1,2,3,4,4,5,6]"
      },
      {
        "input": "lists = []",
        "output": "[]"
      },
      {
        "input": "lists = [[]]",
        "output": "[]"
      }
    ]
  },
  {
    "id": 24,
    "title": "Swap Nodes in Pairs",
    "slug": "swap-nodes-in-pairs",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given a linked list, swap every two adjacent nodes and return its head. You must solve the problem without modifying the values in the list's nodes (i.e., only nodes themselves may be changed.) Example 1: Example 2: Example 3: Example 4: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [1,2,3,4]",
        "output": "[2,1,4,3]"
      },
      {
        "input": "head = []",
        "output": "[]"
      },
      {
        "input": "head = [1]",
        "output": "[1]"
      },
      {
        "input": "head = [1,2,3]",
        "output": "[2,1,3]"
      }
    ],
    "testcases": [
      {
        "input": "head = [1,2,3,4]",
        "output": "[2,1,4,3]"
      },
      {
        "input": "head = []",
        "output": "[]"
      },
      {
        "input": "head = [1]",
        "output": "[1]"
      },
      {
        "input": "head = [1,2,3]",
        "output": "[2,1,3]"
      }
    ]
  },
  {
    "id": 25,
    "title": "Reverse Nodes in k-Group",
    "slug": "reverse-nodes-in-k-group",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "Given the head of a linked list, reverse the nodes of the list k at a time, and return the modified list. k is a positive integer and is less than or equal to the length of the linked list. If the number of nodes is not a multiple of k then left-out nodes, in the end, should remain as it is. You may not alter the values in the list's nodes, only nodes themselves may be changed. Example 1: Example 2: Constraints: Follow-up: Can you solve the problem in O(1) extra memory space?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5], k = 2",
        "output": "[2,1,4,3,5]"
      },
      {
        "input": "head = [1,2,3,4,5], k = 3",
        "output": "[3,2,1,4,5]"
      }
    ],
    "testcases": [
      {
        "input": "head = [1,2,3,4,5], k = 2",
        "output": "[2,1,4,3,5]"
      },
      {
        "input": "head = [1,2,3,4,5], k = 3",
        "output": "[3,2,1,4,5]"
      }
    ]
  },
  {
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
  },
  {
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
  },
  {
    "id": 28,
    "title": "Find the Index of the First Occurrence in a String",
    "slug": "find-the-index-of-the-first-occurrence-in-a-string",
    "difficulty": "Easy",
    "topics": [
      "strings"
    ],
    "statement": "Given two strings needle and haystack, return the index of the first occurrence of needle in haystack, or -1 if needle is not part of haystack. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "haystack = \"sadbutsad\", needle = \"sad\"",
        "output": "0"
      },
      {
        "input": "haystack = \"leetcode\", needle = \"leeto\"",
        "output": "-1"
      }
    ],
    "testcases": [
      {
        "input": "haystack = \"sadbutsad\", needle = \"sad\"",
        "output": "0"
      },
      {
        "input": "haystack = \"leetcode\", needle = \"leeto\"",
        "output": "-1"
      }
    ]
  },
  {
    "id": 29,
    "title": "Divide Two Integers",
    "slug": "divide-two-integers",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "Given two integers dividend and divisor, divide two integers without using multiplication, division, and mod operator. The integer division should truncate toward zero, which means losing its fractional part. For example, 8.345 would be truncated to 8, and -2.7335 would be truncated to -2. Return the quotient after dividing dividend by divisor. Note: Assume we are dealing with an environment that could only store integers within the 32-bit signed integer range: [−231, 231 − 1]. For this problem, if the quotient is strictly greater than 231 - 1, then return 231 - 1, and if the quotient is strictly less than -231, then return -231. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "dividend = 10, divisor = 3",
        "output": "3"
      },
      {
        "input": "dividend = 7, divisor = -3",
        "output": "-2"
      }
    ],
    "testcases": [
      {
        "input": "dividend = 10, divisor = 3",
        "output": "3"
      },
      {
        "input": "dividend = 7, divisor = -3",
        "output": "-2"
      }
    ]
  },
  {
    "id": 30,
    "title": "Substring with Concatenation of All Words",
    "slug": "substring-with-concatenation-of-all-words",
    "difficulty": "Hard",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "You are given a string s and an array of strings words. All the strings of words are of the same length. A concatenated string is a string that exactly contains all the strings of any permutation of words concatenated. Return an array of the starting indices of all the concatenated substrings in s. You can return the answer in any order. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"barfoothefoobarman\", words = [\"foo\",\"bar\"]",
        "output": "[0,9]"
      },
      {
        "input": "s = \"wordgoodgoodgoodbestword\", words = [\"word\",\"good\",\"best\",\"word\"]",
        "output": "[]"
      },
      {
        "input": "s = \"barfoofoobarthefoobarman\", words = [\"bar\",\"foo\",\"the\"]",
        "output": "[6,9,12]"
      }
    ],
    "testcases": [
      {
        "input": "s = \"barfoothefoobarman\", words = [\"foo\",\"bar\"]",
        "output": "[0,9]"
      },
      {
        "input": "s = \"wordgoodgoodgoodbestword\", words = [\"word\",\"good\",\"best\",\"word\"]",
        "output": "[]"
      },
      {
        "input": "s = \"barfoofoobarthefoobarman\", words = [\"bar\",\"foo\",\"the\"]",
        "output": "[6,9,12]"
      }
    ]
  },
  {
    "id": 31,
    "title": "Next Permutation",
    "slug": "next-permutation",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "A permutation of an array of integers is an arrangement of its members into a sequence or linear order. The next permutation of an array of integers is the next lexicographically greater permutation of its integer. More formally, if all the permutations of the array are sorted in one container according to their lexicographical order, then the next permutation of that array is the permutation that follows it in the sorted container. If such arrangement is not possible, the array must be rearranged as the lowest possible order (i.e., sorted in ascending order). Given an array of integers nums, find the next permutation of nums. The replacement must be in place and use only constant extra memory. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3]",
        "output": "[1,3,2]"
      },
      {
        "input": "nums = [3,2,1]",
        "output": "[1,2,3]"
      },
      {
        "input": "nums = [1,1,5]",
        "output": "[1,5,1]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3]",
        "output": "[1,3,2]"
      },
      {
        "input": "nums = [3,2,1]",
        "output": "[1,2,3]"
      },
      {
        "input": "nums = [1,1,5]",
        "output": "[1,5,1]"
      }
    ]
  },
  {
    "id": 32,
    "title": "Longest Valid Parentheses",
    "slug": "longest-valid-parentheses",
    "difficulty": "Hard",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "Given a string containing just the characters '(' and ')', return the length of the longest valid (well-formed) parentheses substring. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"(()\"",
        "output": "2"
      },
      {
        "input": "s = \")()())\"",
        "output": "4"
      },
      {
        "input": "s = \"\"",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "s = \"(()\"",
        "output": "2"
      },
      {
        "input": "s = \")()())\"",
        "output": "4"
      },
      {
        "input": "s = \"\"",
        "output": "0"
      }
    ]
  },
  {
    "id": 33,
    "title": "Search in Rotated Sorted Array",
    "slug": "search-in-rotated-sorted-array",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "There is an integer array nums sorted in ascending order (with distinct values). Prior to being passed to your function, nums is possibly rotated at an unknown pivot index k (1 <= k < nums.length) such that the resulting array is [nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]] (0-indexed). For example, [0,1,2,4,5,6,7] might be rotated at pivot index 3 and become [4,5,6,7,0,1,2]. Given the array nums after the possible rotation and an integer target, return the index of target if it is in nums, or -1 if it is not in nums. You must write an algorithm with O(log n) runtime complexity. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 0",
        "output": "4"
      },
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 3",
        "output": "-1"
      },
      {
        "input": "nums = [1], target = 0",
        "output": "-1"
      }
    ],
    "testcases": [
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 0",
        "output": "4"
      },
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 3",
        "output": "-1"
      },
      {
        "input": "nums = [1], target = 0",
        "output": "-1"
      }
    ]
  },
  {
    "id": 34,
    "title": "Find First and Last Position of Element in Sorted Array",
    "slug": "find-first-and-last-position-of-element-in-sorted-array",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value. If target is not found in the array, return [-1, -1]. You must write an algorithm with O(log n) runtime complexity. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [5,7,7,8,8,10], target = 8",
        "output": "[3,4]"
      },
      {
        "input": "nums = [5,7,7,8,8,10], target = 6",
        "output": "[-1,-1]"
      },
      {
        "input": "nums = [], target = 0",
        "output": "[-1,-1]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [5,7,7,8,8,10], target = 8",
        "output": "[3,4]"
      },
      {
        "input": "nums = [5,7,7,8,8,10], target = 6",
        "output": "[-1,-1]"
      },
      {
        "input": "nums = [], target = 0",
        "output": "[-1,-1]"
      }
    ]
  },
  {
    "id": 35,
    "title": "Search Insert Position",
    "slug": "search-insert-position",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order. You must write an algorithm with O(log n) runtime complexity. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,3,5,6], target = 5",
        "output": "2"
      },
      {
        "input": "nums = [1,3,5,6], target = 2",
        "output": "1"
      },
      {
        "input": "nums = [1,3,5,6], target = 7",
        "output": "4"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,3,5,6], target = 5",
        "output": "2"
      },
      {
        "input": "nums = [1,3,5,6], target = 2",
        "output": "1"
      },
      {
        "input": "nums = [1,3,5,6], target = 7",
        "output": "4"
      }
    ]
  },
  {
    "id": 36,
    "title": "Valid Sudoku",
    "slug": "valid-sudoku",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Determine if a 9 x 9 Sudoku board is valid. Only the filled cells need to be validated according to the following rules: Note: Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "board = \n[[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"]\n,[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"]\n,[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"]\n,[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"]\n,[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"]\n,[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"]\n,[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"]\n,[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"]\n,[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]",
        "output": "true"
      },
      {
        "input": "board = \n[[\"8\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"]\n,[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"]\n,[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"]\n,[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"]\n,[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"]\n,[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"]\n,[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"]\n,[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"]\n,[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "board = \n[[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"]\n,[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"]\n,[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"]\n,[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"]\n,[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"]\n,[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"]\n,[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"]\n,[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"]\n,[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]",
        "output": "true"
      },
      {
        "input": "board = \n[[\"8\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"]\n,[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"]\n,[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"]\n,[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"]\n,[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"]\n,[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"]\n,[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"]\n,[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"]\n,[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]",
        "output": "false"
      }
    ]
  },
  {
    "id": 37,
    "title": "Sudoku Solver",
    "slug": "sudoku-solver",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Write a program to solve a Sudoku puzzle by filling the empty cells. A sudoku solution must satisfy all of the following rules: The '.' character indicates empty cells. Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "board = [[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]",
        "output": "[[\"5\",\"3\",\"4\",\"6\",\"7\",\"8\",\"9\",\"1\",\"2\"],[\"6\",\"7\",\"2\",\"1\",\"9\",\"5\",\"3\",\"4\",\"8\"],[\"1\",\"9\",\"8\",\"3\",\"4\",\"2\",\"5\",\"6\",\"7\"],[\"8\",\"5\",\"9\",\"7\",\"6\",\"1\",\"4\",\"2\",\"3\"],[\"4\",\"2\",\"6\",\"8\",\"5\",\"3\",\"7\",\"9\",\"1\"],[\"7\",\"1\",\"3\",\"9\",\"2\",\"4\",\"8\",\"5\",\"6\"],[\"9\",\"6\",\"1\",\"5\",\"3\",\"7\",\"2\",\"8\",\"4\"],[\"2\",\"8\",\"7\",\"4\",\"1\",\"9\",\"6\",\"3\",\"5\"],[\"3\",\"4\",\"5\",\"2\",\"8\",\"6\",\"1\",\"7\",\"9\"]]"
      }
    ],
    "testcases": [
      {
        "input": "board = [[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]",
        "output": "[[\"5\",\"3\",\"4\",\"6\",\"7\",\"8\",\"9\",\"1\",\"2\"],[\"6\",\"7\",\"2\",\"1\",\"9\",\"5\",\"3\",\"4\",\"8\"],[\"1\",\"9\",\"8\",\"3\",\"4\",\"2\",\"5\",\"6\",\"7\"],[\"8\",\"5\",\"9\",\"7\",\"6\",\"1\",\"4\",\"2\",\"3\"],[\"4\",\"2\",\"6\",\"8\",\"5\",\"3\",\"7\",\"9\",\"1\"],[\"7\",\"1\",\"3\",\"9\",\"2\",\"4\",\"8\",\"5\",\"6\"],[\"9\",\"6\",\"1\",\"5\",\"3\",\"7\",\"2\",\"8\",\"4\"],[\"2\",\"8\",\"7\",\"4\",\"1\",\"9\",\"6\",\"3\",\"5\"],[\"3\",\"4\",\"5\",\"2\",\"8\",\"6\",\"1\",\"7\",\"9\"]]"
      }
    ]
  },
  {
    "id": 38,
    "title": "Count and Say",
    "slug": "count-and-say",
    "difficulty": "Medium",
    "topics": [
      "strings"
    ],
    "statement": "The count-and-say sequence is a sequence of digit strings defined by the recursive formula: Run-length encoding (RLE) is a string compression method that works by replacing consecutive identical characters (repeated 2 or more times) with the concatenation of the character and the number marking the count of the characters (length of the run). For example, to compress the string \"3322251\" we replace \"33\" with \"23\", replace \"222\" with \"32\", replace \"5\" with \"15\" and replace \"1\" with \"11\". Thus the compressed string becomes \"23321511\". Given a positive integer n, return the nth element of the count-and-say sequence. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 39,
    "title": "Combination Sum",
    "slug": "combination-sum",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an array of distinct integers candidates and a target integer target, return a list of all unique combinations of candidates where the chosen numbers sum to target. You may return the combinations in any order. The same number may be chosen from candidates an unlimited number of times. Two combinations are unique if the frequency of at least one of the chosen numbers is different. The test cases are generated such that the number of unique combinations that sum up to target is less than 150 combinations for the given input. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "candidates = [2,3,6,7], target = 7",
        "output": "[[2,2,3],[7]]"
      },
      {
        "input": "candidates = [2,3,5], target = 8",
        "output": "[[2,2,2,2],[2,3,3],[3,5]]"
      },
      {
        "input": "candidates = [2], target = 1",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "candidates = [2,3,6,7], target = 7",
        "output": "[[2,2,3],[7]]"
      },
      {
        "input": "candidates = [2,3,5], target = 8",
        "output": "[[2,2,2,2],[2,3,3],[3,5]]"
      },
      {
        "input": "candidates = [2], target = 1",
        "output": "[]"
      }
    ]
  },
  {
    "id": 40,
    "title": "Combination Sum II",
    "slug": "combination-sum-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given a collection of candidate numbers (candidates) and a target number (target), find all unique combinations in candidates where the candidate numbers sum to target. Each number in candidates may only be used once in the combination. Note: The solution set must not contain duplicate combinations. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "candidates = [10,1,2,7,6,1,5], target = 8",
        "output": "[\n[1,1,6],\n[1,2,5],\n[1,7],\n[2,6]\n]"
      },
      {
        "input": "candidates = [2,5,2,1,2], target = 5",
        "output": "[\n[1,2,2],\n[5]\n]"
      }
    ],
    "testcases": [
      {
        "input": "candidates = [10,1,2,7,6,1,5], target = 8",
        "output": "[\n[1,1,6],\n[1,2,5],\n[1,7],\n[2,6]\n]"
      },
      {
        "input": "candidates = [2,5,2,1,2], target = 5",
        "output": "[\n[1,2,2],\n[5]\n]"
      }
    ]
  },
  {
    "id": 41,
    "title": "First Missing Positive",
    "slug": "first-missing-positive",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an unsorted integer array nums. Return the smallest positive integer that is not present in nums. You must implement an algorithm that runs in O(n) time and uses O(1) auxiliary space. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,0]",
        "output": "3"
      },
      {
        "input": "nums = [3,4,-1,1]",
        "output": "2"
      },
      {
        "input": "nums = [7,8,9,11,12]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,0]",
        "output": "3"
      },
      {
        "input": "nums = [3,4,-1,1]",
        "output": "2"
      },
      {
        "input": "nums = [7,8,9,11,12]",
        "output": "1"
      }
    ]
  },
  {
    "id": 42,
    "title": "Trapping Rain Water",
    "slug": "trapping-rain-water",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
        "output": "6"
      },
      {
        "input": "height = [4,2,0,3,2,5]",
        "output": "9"
      }
    ],
    "testcases": [
      {
        "input": "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
        "output": "6"
      },
      {
        "input": "height = [4,2,0,3,2,5]",
        "output": "9"
      }
    ]
  },
  {
    "id": 43,
    "title": "Multiply Strings",
    "slug": "multiply-strings",
    "difficulty": "Medium",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Given two non-negative integers num1 and num2 represented as strings, return the product of num1 and num2, also represented as a string. Note: You must not use any built-in BigInteger library or convert the inputs to integer directly. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "num1 = \"2\", num2 = \"3\"",
        "output": "\"6\""
      },
      {
        "input": "num1 = \"123\", num2 = \"456\"",
        "output": "\"56088\""
      }
    ],
    "testcases": [
      {
        "input": "num1 = \"2\", num2 = \"3\"",
        "output": "\"6\""
      },
      {
        "input": "num1 = \"123\", num2 = \"456\"",
        "output": "\"56088\""
      }
    ]
  },
  {
    "id": 44,
    "title": "Wildcard Matching",
    "slug": "wildcard-matching",
    "difficulty": "Hard",
    "topics": [
      "strings",
      "dp",
      "greedy"
    ],
    "statement": "Given an input string (s) and a pattern (p), implement wildcard pattern matching with support for '?' and '*' where: The matching should cover the entire input string (not partial). Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"aa\", p = \"a\"",
        "output": "false"
      },
      {
        "input": "s = \"aa\", p = \"*\"",
        "output": "true"
      },
      {
        "input": "s = \"cb\", p = \"?a\"",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "s = \"aa\", p = \"a\"",
        "output": "false"
      },
      {
        "input": "s = \"aa\", p = \"*\"",
        "output": "true"
      },
      {
        "input": "s = \"cb\", p = \"?a\"",
        "output": "false"
      }
    ]
  },
  {
    "id": 45,
    "title": "Jump Game II",
    "slug": "jump-game-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp",
      "greedy"
    ],
    "statement": "You are given a 0-indexed array of integers nums of length n. You are initially positioned at nums[0]. Each element nums[i] represents the maximum length of a forward jump from index i. In other words, if you are at nums[i], you can jump to any nums[i + j] where: Return the minimum number of jumps to reach nums[n - 1]. The test cases are generated such that you can reach nums[n - 1]. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [2,3,1,1,4]",
        "output": "2"
      },
      {
        "input": "nums = [2,3,0,1,4]",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "nums = [2,3,1,1,4]",
        "output": "2"
      },
      {
        "input": "nums = [2,3,0,1,4]",
        "output": "2"
      }
    ]
  },
  {
    "id": 46,
    "title": "Permutations",
    "slug": "permutations",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an array nums of distinct integers, return all the possible permutations. You can return the answer in any order. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3]",
        "output": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]"
      },
      {
        "input": "nums = [0,1]",
        "output": "[[0,1],[1,0]]"
      },
      {
        "input": "nums = [1]",
        "output": "[[1]]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3]",
        "output": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]"
      },
      {
        "input": "nums = [0,1]",
        "output": "[[0,1],[1,0]]"
      },
      {
        "input": "nums = [1]",
        "output": "[[1]]"
      }
    ]
  },
  {
    "id": 47,
    "title": "Permutations II",
    "slug": "permutations-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given a collection of numbers, nums, that might contain duplicates, return all possible unique permutations in any order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,1,2]",
        "output": "[[1,1,2],\n [1,2,1],\n [2,1,1]]"
      },
      {
        "input": "nums = [1,2,3]",
        "output": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,1,2]",
        "output": "[[1,1,2],\n [1,2,1],\n [2,1,1]]"
      },
      {
        "input": "nums = [1,2,3]",
        "output": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]"
      }
    ]
  },
  {
    "id": 48,
    "title": "Rotate Image",
    "slug": "rotate-image",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math"
    ],
    "statement": "You are given an n x n 2D matrix representing an image, rotate the image by 90 degrees (clockwise). You have to rotate the image in-place, which means you have to modify the input 2D matrix directly. DO NOT allocate another 2D matrix and do the rotation. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
        "output": "[[7,4,1],[8,5,2],[9,6,3]]"
      },
      {
        "input": "matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]",
        "output": "[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]"
      }
    ],
    "testcases": [
      {
        "input": "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
        "output": "[[7,4,1],[8,5,2],[9,6,3]]"
      },
      {
        "input": "matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]",
        "output": "[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]"
      }
    ]
  },
  {
    "id": 49,
    "title": "Group Anagrams",
    "slug": "group-anagrams",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash",
      "strings"
    ],
    "statement": "Given an array of strings strs, group the anagrams together. You can return the answer in any order. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
        "output": "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]"
      },
      {
        "input": "strs = [\"\"]",
        "output": "[[\"\"]]"
      },
      {
        "input": "strs = [\"a\"]",
        "output": "[[\"a\"]]"
      }
    ],
    "testcases": [
      {
        "input": "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
        "output": "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]"
      },
      {
        "input": "strs = [\"\"]",
        "output": "[[\"\"]]"
      },
      {
        "input": "strs = [\"a\"]",
        "output": "[[\"a\"]]"
      }
    ]
  },
  {
    "id": 50,
    "title": "Pow(x, n)",
    "slug": "powx-n",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "Implement pow(x, n), which calculates x raised to the power n (i.e., xn). Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "x = 2.00000, n = 10",
        "output": "1024.00000"
      },
      {
        "input": "x = 2.10000, n = 3",
        "output": "9.26100"
      },
      {
        "input": "x = 2.00000, n = -2",
        "output": "0.25000"
      }
    ],
    "testcases": [
      {
        "input": "x = 2.00000, n = 10",
        "output": "1024.00000"
      },
      {
        "input": "x = 2.10000, n = 3",
        "output": "9.26100"
      },
      {
        "input": "x = 2.00000, n = -2",
        "output": "0.25000"
      }
    ]
  },
  {
    "id": 51,
    "title": "N-Queens",
    "slug": "n-queens",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other. Given an integer n, return all distinct solutions to the n-queens puzzle. You may return the answer in any order. Each solution contains a distinct board configuration of the n-queens' placement, where 'Q' and '.' both indicate a queen and an empty space, respectively. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 4",
        "output": "[[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],[\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]"
      },
      {
        "input": "n = 1",
        "output": "[[\"Q\"]]"
      }
    ],
    "testcases": [
      {
        "input": "n = 4",
        "output": "[[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],[\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]"
      },
      {
        "input": "n = 1",
        "output": "[[\"Q\"]]"
      }
    ]
  },
  {
    "id": 52,
    "title": "N-Queens II",
    "slug": "n-queens-ii",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other. Given an integer n, return the number of distinct solutions to the n-queens puzzle. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 4",
        "output": "2"
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "n = 4",
        "output": "2"
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ]
  },
  {
    "id": 53,
    "title": "Maximum Subarray",
    "slug": "maximum-subarray",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "Given an integer array nums, find the subarray with the largest sum, and return its sum. Example 1: Example 2: Example 3: Constraints: Follow up: If you have figured out the O(n) solution, try coding another solution using the divide and conquer approach, which is more subtle.",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        "output": "6"
      },
      {
        "input": "nums = [1]",
        "output": "1"
      },
      {
        "input": "nums = [5,4,-1,7,8]",
        "output": "23"
      }
    ],
    "testcases": [
      {
        "input": "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        "output": "6"
      },
      {
        "input": "nums = [1]",
        "output": "1"
      },
      {
        "input": "nums = [5,4,-1,7,8]",
        "output": "23"
      }
    ]
  },
  {
    "id": 54,
    "title": "Spiral Matrix",
    "slug": "spiral-matrix",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an m x n matrix, return all elements of the matrix in spiral order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
        "output": "[1,2,3,6,9,8,7,4,5]"
      },
      {
        "input": "matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]",
        "output": "[1,2,3,4,8,12,11,10,9,5,6,7]"
      }
    ],
    "testcases": [
      {
        "input": "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
        "output": "[1,2,3,6,9,8,7,4,5]"
      },
      {
        "input": "matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]",
        "output": "[1,2,3,4,8,12,11,10,9,5,6,7]"
      }
    ]
  },
  {
    "id": 55,
    "title": "Jump Game",
    "slug": "jump-game",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp",
      "greedy"
    ],
    "statement": "You are given an integer array nums. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position. Return true if you can reach the last index, or false otherwise. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [2,3,1,1,4]",
        "output": "true"
      },
      {
        "input": "nums = [3,2,1,0,4]",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "nums = [2,3,1,1,4]",
        "output": "true"
      },
      {
        "input": "nums = [3,2,1,0,4]",
        "output": "false"
      }
    ]
  },
  {
    "id": 56,
    "title": "Merge Intervals",
    "slug": "merge-intervals",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        "output": "[[1,6],[8,10],[15,18]]"
      },
      {
        "input": "intervals = [[1,4],[4,5]]",
        "output": "[[1,5]]"
      }
    ],
    "testcases": [
      {
        "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        "output": "[[1,6],[8,10],[15,18]]"
      },
      {
        "input": "intervals = [[1,4],[4,5]]",
        "output": "[[1,5]]"
      }
    ]
  },
  {
    "id": 57,
    "title": "Insert Interval",
    "slug": "insert-interval",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "You are given an array of non-overlapping intervals intervals where intervals[i] = [starti, endi] represent the start and the end of the ith interval and intervals is sorted in ascending order by starti. You are also given an interval newInterval = [start, end] that represents the start and end of another interval. Insert newInterval into intervals such that intervals is still sorted in ascending order by starti and intervals still does not have any overlapping intervals (merge overlapping intervals if necessary). Return intervals after the insertion. Note that you don't need to modify intervals in-place. You can make a new array and return it. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "intervals = [[1,3],[6,9]], newInterval = [2,5]",
        "output": "[[1,5],[6,9]]"
      },
      {
        "input": "intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]",
        "output": "[[1,2],[3,10],[12,16]]"
      }
    ],
    "testcases": [
      {
        "input": "intervals = [[1,3],[6,9]], newInterval = [2,5]",
        "output": "[[1,5],[6,9]]"
      },
      {
        "input": "intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]",
        "output": "[[1,2],[3,10],[12,16]]"
      }
    ]
  },
  {
    "id": 58,
    "title": "Length of Last Word",
    "slug": "length-of-last-word",
    "difficulty": "Easy",
    "topics": [
      "strings"
    ],
    "statement": "Given a string s consisting of words and spaces, return the length of the last word in the string. A word is a maximal substring consisting of non-space characters only. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"Hello World\"",
        "output": "5"
      },
      {
        "input": "s = \"   fly me   to   the moon  \"",
        "output": "4"
      },
      {
        "input": "s = \"luffy is still joyboy\"",
        "output": "6"
      }
    ],
    "testcases": [
      {
        "input": "s = \"Hello World\"",
        "output": "5"
      },
      {
        "input": "s = \"   fly me   to   the moon  \"",
        "output": "4"
      },
      {
        "input": "s = \"luffy is still joyboy\"",
        "output": "6"
      }
    ]
  },
  {
    "id": 59,
    "title": "Spiral Matrix II",
    "slug": "spiral-matrix-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given a positive integer n, generate an n x n matrix filled with elements from 1 to n2 in spiral order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 3",
        "output": "[[1,2,3],[8,9,4],[7,6,5]]"
      },
      {
        "input": "n = 1",
        "output": "[[1]]"
      }
    ],
    "testcases": [
      {
        "input": "n = 3",
        "output": "[[1,2,3],[8,9,4],[7,6,5]]"
      },
      {
        "input": "n = 1",
        "output": "[[1]]"
      }
    ]
  },
  {
    "id": 60,
    "title": "Permutation Sequence",
    "slug": "permutation-sequence",
    "difficulty": "Hard",
    "topics": [
      "math"
    ],
    "statement": "The set [1, 2, 3, ..., n] contains a total of n! unique permutations. By listing and labeling all of the permutations in order, we get the following sequence for n = 3: Given n and k, return the kth permutation sequence. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 3, k = 3",
        "output": "\"213\""
      },
      {
        "input": "n = 4, k = 9",
        "output": "\"2314\""
      },
      {
        "input": "n = 3, k = 1",
        "output": "\"123\""
      }
    ],
    "testcases": [
      {
        "input": "n = 3, k = 3",
        "output": "\"213\""
      },
      {
        "input": "n = 4, k = 9",
        "output": "\"2314\""
      },
      {
        "input": "n = 3, k = 1",
        "output": "\"123\""
      }
    ]
  },
  {
    "id": 61,
    "title": "Rotate List",
    "slug": "rotate-list",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given the head of a linked list, rotate the list to the right by k places. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5], k = 2",
        "output": "[4,5,1,2,3]"
      },
      {
        "input": "head = [0,1,2], k = 4",
        "output": "[2,0,1]"
      }
    ],
    "testcases": [
      {
        "input": "head = [1,2,3,4,5], k = 2",
        "output": "[4,5,1,2,3]"
      },
      {
        "input": "head = [0,1,2], k = 4",
        "output": "[2,0,1]"
      }
    ]
  },
  {
    "id": 62,
    "title": "Unique Paths",
    "slug": "unique-paths",
    "difficulty": "Medium",
    "topics": [
      "math",
      "dp"
    ],
    "statement": "There is a robot on an m x n grid. The robot is initially located at the top-left corner (i.e., grid[0][0]). The robot tries to move to the bottom-right corner (i.e., grid[m - 1][n - 1]). The robot can only move either down or right at any point in time. Given the two integers m and n, return the number of possible unique paths that the robot can take to reach the bottom-right corner. The test cases are generated so that the answer will be less than or equal to 2 * 109. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "m = 3, n = 7",
        "output": "28"
      },
      {
        "input": "m = 3, n = 2",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "m = 3, n = 7",
        "output": "28"
      },
      {
        "input": "m = 3, n = 2",
        "output": "3"
      }
    ]
  },
  {
    "id": 63,
    "title": "Unique Paths II",
    "slug": "unique-paths-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "You are given an m x n integer array grid. There is a robot initially located at the top-left corner (i.e., grid[0][0]). The robot tries to move to the bottom-right corner (i.e., grid[m - 1][n - 1]). The robot can only move either down or right at any point in time. An obstacle and space are marked as 1 or 0 respectively in grid. A path that the robot takes cannot include any square that is an obstacle. Return the number of possible unique paths that the robot can take to reach the bottom-right corner. The testcases are generated so that the answer will be less than or equal to 2 * 109. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]",
        "output": "2"
      },
      {
        "input": "obstacleGrid = [[0,1],[0,0]]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]",
        "output": "2"
      },
      {
        "input": "obstacleGrid = [[0,1],[0,0]]",
        "output": "1"
      }
    ]
  },
  {
    "id": 64,
    "title": "Minimum Path Sum",
    "slug": "minimum-path-sum",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "Given a m x n grid filled with non-negative numbers, find a path from top left to bottom right, which minimizes the sum of all numbers along its path. Note: You can only move either down or right at any point in time. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "grid = [[1,3,1],[1,5,1],[4,2,1]]",
        "output": "7"
      },
      {
        "input": "grid = [[1,2,3],[4,5,6]]",
        "output": "12"
      }
    ],
    "testcases": [
      {
        "input": "grid = [[1,3,1],[1,5,1],[4,2,1]]",
        "output": "7"
      },
      {
        "input": "grid = [[1,2,3],[4,5,6]]",
        "output": "12"
      }
    ]
  },
  {
    "id": 65,
    "title": "Valid Number",
    "slug": "valid-number",
    "difficulty": "Hard",
    "topics": [
      "strings"
    ],
    "statement": "Given a string s, return whether s is a valid number. For example, all the following are valid numbers: \"2\", \"0089\", \"-0.1\", \"+3.14\", \"4.\", \"-.9\", \"2e10\", \"-90E3\", \"3e+7\", \"+6e-1\", \"53.5e93\", \"-123.456e789\", while the following are not valid numbers: \"abc\", \"1a\", \"1e\", \"e3\", \"99e2.5\", \"--6\", \"-+3\", \"95a54e53\". Formally, a valid number is defined using one of the following definitions: An integer number is defined with an optional sign '-' or '+' followed by digits. A decimal number is defined with an optional sign '-' or '+' followed by one of the following definitions: An exponent is defined with an exponent notation 'e' or 'E' followed by an integer number. The digits are defined as one or more digits. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"0\"",
        "output": "true"
      },
      {
        "input": "s = \"e\"",
        "output": "false"
      },
      {
        "input": "s = \".\"",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "s = \"0\"",
        "output": "true"
      },
      {
        "input": "s = \"e\"",
        "output": "false"
      },
      {
        "input": "s = \".\"",
        "output": "false"
      }
    ]
  },
  {
    "id": 66,
    "title": "Plus One",
    "slug": "plus-one",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "math"
    ],
    "statement": "You are given a large integer represented as an integer array digits, where each digits[i] is the ith digit of the integer. The digits are ordered from most significant to least significant in left-to-right order. The large integer does not contain any leading 0's. Increment the large integer by one and return the resulting array of digits. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "digits = [1,2,3]",
        "output": "[1,2,4]"
      },
      {
        "input": "digits = [4,3,2,1]",
        "output": "[4,3,2,2]"
      },
      {
        "input": "digits = [9]",
        "output": "[1,0]"
      }
    ],
    "testcases": [
      {
        "input": "digits = [1,2,3]",
        "output": "[1,2,4]"
      },
      {
        "input": "digits = [4,3,2,1]",
        "output": "[4,3,2,2]"
      },
      {
        "input": "digits = [9]",
        "output": "[1,0]"
      }
    ]
  },
  {
    "id": 67,
    "title": "Add Binary",
    "slug": "add-binary",
    "difficulty": "Easy",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Given two binary strings a and b, return their sum as a binary string. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "a = \"11\", b = \"1\"",
        "output": "\"100\""
      },
      {
        "input": "a = \"1010\", b = \"1011\"",
        "output": "\"10101\""
      }
    ],
    "testcases": [
      {
        "input": "a = \"11\", b = \"1\"",
        "output": "\"100\""
      },
      {
        "input": "a = \"1010\", b = \"1011\"",
        "output": "\"10101\""
      }
    ]
  },
  {
    "id": 68,
    "title": "Text Justification",
    "slug": "text-justification",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "strings"
    ],
    "statement": "Given an array of strings words and a width maxWidth, format the text such that each line has exactly maxWidth characters and is fully (left and right) justified. You should pack your words in a greedy approach; that is, pack as many words as you can in each line. Pad extra spaces ' ' when necessary so that each line has exactly maxWidth characters. Extra spaces between words should be distributed as evenly as possible. If the number of spaces on a line does not divide evenly between words, the empty slots on the left will be assigned more spaces than the slots on the right. For the last line of text, it should be left-justified, and no extra space is inserted between words. Note: Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "words = [\"This\", \"is\", \"an\", \"example\", \"of\", \"text\", \"justification.\"], maxWidth = 16",
        "output": "[\n   \"This    is    an\",\n   \"example  of text\",\n   \"justification.  \"\n]"
      },
      {
        "input": "words = [\"What\",\"must\",\"be\",\"acknowledgment\",\"shall\",\"be\"], maxWidth = 16",
        "output": "[\n  \"What   must   be\",\n  \"acknowledgment  \",\n  \"shall be        \"\n]"
      },
      {
        "input": "words = [\"Science\",\"is\",\"what\",\"we\",\"understand\",\"well\",\"enough\",\"to\",\"explain\",\"to\",\"a\",\"computer.\",\"Art\",\"is\",\"everything\",\"else\",\"we\",\"do\"], maxWidth = 20",
        "output": "[\n  \"Science  is  what we\",\n  \"understand      well\",\n  \"enough to explain to\",\n  \"a  computer.  Art is\",\n  \"everything  else  we\",\n  \"do                  \"\n]"
      }
    ],
    "testcases": [
      {
        "input": "words = [\"This\", \"is\", \"an\", \"example\", \"of\", \"text\", \"justification.\"], maxWidth = 16",
        "output": "[\n   \"This    is    an\",\n   \"example  of text\",\n   \"justification.  \"\n]"
      },
      {
        "input": "words = [\"What\",\"must\",\"be\",\"acknowledgment\",\"shall\",\"be\"], maxWidth = 16",
        "output": "[\n  \"What   must   be\",\n  \"acknowledgment  \",\n  \"shall be        \"\n]"
      },
      {
        "input": "words = [\"Science\",\"is\",\"what\",\"we\",\"understand\",\"well\",\"enough\",\"to\",\"explain\",\"to\",\"a\",\"computer.\",\"Art\",\"is\",\"everything\",\"else\",\"we\",\"do\"], maxWidth = 20",
        "output": "[\n  \"Science  is  what we\",\n  \"understand      well\",\n  \"enough to explain to\",\n  \"a  computer.  Art is\",\n  \"everything  else  we\",\n  \"do                  \"\n]"
      }
    ]
  },
  {
    "id": 69,
    "title": "Sqrt(x)",
    "slug": "sqrtx",
    "difficulty": "Easy",
    "topics": [
      "math"
    ],
    "statement": "Given a non-negative integer x, return the square root of x rounded down to the nearest integer. The returned integer should be non-negative as well. You must not use any built-in exponent function or operator. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "x = 4",
        "output": "2"
      },
      {
        "input": "x = 8",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "x = 4",
        "output": "2"
      },
      {
        "input": "x = 8",
        "output": "2"
      }
    ]
  },
  {
    "id": 70,
    "title": "Climbing Stairs",
    "slug": "climbing-stairs",
    "difficulty": "Easy",
    "topics": [
      "math",
      "dp"
    ],
    "statement": "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top? Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 2",
        "output": "2"
      },
      {
        "input": "n = 3",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "n = 2",
        "output": "2"
      },
      {
        "input": "n = 3",
        "output": "3"
      }
    ]
  },
  {
    "id": 71,
    "title": "Simplify Path",
    "slug": "simplify-path",
    "difficulty": "Medium",
    "topics": [
      "strings"
    ],
    "statement": "You are given an absolute path for a Unix-style file system, which always begins with a slash '/'. Your task is to transform this absolute path into its simplified canonical path. The rules of a Unix-style file system are as follows: The simplified canonical path should follow these rules: Return the simplified canonical path. Example 1: Example 2: Example 3: Example 4: Example 5: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "path = \"/home/\"",
        "output": "\"/home\""
      },
      {
        "input": "path = \"/home//foo/\"",
        "output": "\"/home/foo\""
      },
      {
        "input": "path = \"/home/user/Documents/../Pictures\"",
        "output": "\"/home/user/Pictures\""
      },
      {
        "input": "path = \"/../\"",
        "output": "\"/\""
      },
      {
        "input": "path = \"/.../a/../b/c/../d/./\"",
        "output": "\"/.../b/d\""
      }
    ],
    "testcases": [
      {
        "input": "path = \"/home/\"",
        "output": "\"/home\""
      },
      {
        "input": "path = \"/home//foo/\"",
        "output": "\"/home/foo\""
      },
      {
        "input": "path = \"/home/user/Documents/../Pictures\"",
        "output": "\"/home/user/Pictures\""
      },
      {
        "input": "path = \"/../\"",
        "output": "\"/\""
      },
      {
        "input": "path = \"/.../a/../b/c/../d/./\"",
        "output": "\"/.../b/d\""
      }
    ]
  },
  {
    "id": 72,
    "title": "Edit Distance",
    "slug": "edit-distance",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2. You have the following three operations permitted on a word: Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "word1 = \"horse\", word2 = \"ros\"",
        "output": "3"
      },
      {
        "input": "word1 = \"intention\", word2 = \"execution\"",
        "output": "5"
      }
    ],
    "testcases": [
      {
        "input": "word1 = \"horse\", word2 = \"ros\"",
        "output": "3"
      },
      {
        "input": "word1 = \"intention\", word2 = \"execution\"",
        "output": "5"
      }
    ]
  },
  {
    "id": 73,
    "title": "Set Matrix Zeroes",
    "slug": "set-matrix-zeroes",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an m x n integer matrix matrix, if an element is 0, set its entire row and column to 0's. You must do it in place. Example 1: Example 2: Constraints: Follow up:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
        "output": "[[1,0,1],[0,0,0],[1,0,1]]"
      },
      {
        "input": "matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]",
        "output": "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]"
      }
    ],
    "testcases": [
      {
        "input": "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
        "output": "[[1,0,1],[0,0,0],[1,0,1]]"
      },
      {
        "input": "matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]",
        "output": "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]"
      }
    ]
  },
  {
    "id": 74,
    "title": "Search a 2D Matrix",
    "slug": "search-a-2d-matrix",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "You are given an m x n integer matrix matrix with the following two properties: Given an integer target, return true if target is in matrix or false otherwise. You must write a solution in O(log(m * n)) time complexity. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3",
        "output": "true"
      },
      {
        "input": "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 13",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3",
        "output": "true"
      },
      {
        "input": "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 13",
        "output": "false"
      }
    ]
  },
  {
    "id": 75,
    "title": "Sort Colors",
    "slug": "sort-colors",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an array nums with n objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red, white, and blue. We will use the integers 0, 1, and 2 to represent the color red, white, and blue, respectively. You must solve this problem without using the library's sort function. Example 1: Example 2: Constraints: Follow up: Could you come up with a one-pass algorithm using only constant extra space?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [2,0,2,1,1,0]",
        "output": "[0,0,1,1,2,2]"
      },
      {
        "input": "nums = [2,0,1]",
        "output": "[0,1,2]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [2,0,2,1,1,0]",
        "output": "[0,0,1,1,2,2]"
      },
      {
        "input": "nums = [2,0,1]",
        "output": "[0,1,2]"
      }
    ]
  },
  {
    "id": 76,
    "title": "Minimum Window Substring",
    "slug": "minimum-window-substring",
    "difficulty": "Hard",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return the empty string \"\". The testcases will be generated such that the answer is unique. Example 1: Example 2: Example 3: Constraints: Follow up: Could you find an algorithm that runs in O(m + n) time?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"ADOBECODEBANC\", t = \"ABC\"",
        "output": "\"BANC\""
      },
      {
        "input": "s = \"a\", t = \"a\"",
        "output": "\"a\""
      },
      {
        "input": "s = \"a\", t = \"aa\"",
        "output": "\"\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"ADOBECODEBANC\", t = \"ABC\"",
        "output": "\"BANC\""
      },
      {
        "input": "s = \"a\", t = \"a\"",
        "output": "\"a\""
      },
      {
        "input": "s = \"a\", t = \"aa\"",
        "output": "\"\""
      }
    ]
  },
  {
    "id": 77,
    "title": "Combinations",
    "slug": "combinations",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given two integers n and k, return all possible combinations of k numbers chosen from the range [1, n]. You may return the answer in any order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 4, k = 2",
        "output": "[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]"
      },
      {
        "input": "n = 1, k = 1",
        "output": "[[1]]"
      }
    ],
    "testcases": [
      {
        "input": "n = 4, k = 2",
        "output": "[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]"
      },
      {
        "input": "n = 1, k = 1",
        "output": "[[1]]"
      }
    ]
  },
  {
    "id": 78,
    "title": "Subsets",
    "slug": "subsets",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums of unique elements, return all possible subsets (the power set). The solution set must not contain duplicate subsets. Return the solution in any order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3]",
        "output": "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]"
      },
      {
        "input": "nums = [0]",
        "output": "[[],[0]]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3]",
        "output": "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]"
      },
      {
        "input": "nums = [0]",
        "output": "[[],[0]]"
      }
    ]
  },
  {
    "id": 79,
    "title": "Word Search",
    "slug": "word-search",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "strings",
      "dfs"
    ],
    "statement": "Given an m x n grid of characters board and a string word, return true if word exists in the grid. The word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once. Example 1: Example 2: Example 3: Constraints: Follow up: Could you use search pruning to make your solution faster with a larger board?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCCED\"",
        "output": "true"
      },
      {
        "input": "board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"SEE\"",
        "output": "true"
      },
      {
        "input": "board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCB\"",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCCED\"",
        "output": "true"
      },
      {
        "input": "board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"SEE\"",
        "output": "true"
      },
      {
        "input": "board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCB\"",
        "output": "false"
      }
    ]
  },
  {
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
  },
  {
    "id": 81,
    "title": "Search in Rotated Sorted Array II",
    "slug": "search-in-rotated-sorted-array-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "There is an integer array nums sorted in non-decreasing order (not necessarily with distinct values). Before being passed to your function, nums is rotated at an unknown pivot index k (0 <= k < nums.length) such that the resulting array is [nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]] (0-indexed). For example, [0,1,2,4,4,4,5,6,6,7] might be rotated at pivot index 5 and become [4,5,6,6,7,0,1,2,4,4]. Given the array nums after the rotation and an integer target, return true if target is in nums, or false if it is not in nums. You must decrease the overall operation steps as much as possible. Example 1: Example 2: Constraints: Follow up: This problem is similar to Search in Rotated Sorted Array, but nums may contain duplicates. Would this affect the runtime complexity? How and why?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [2,5,6,0,0,1,2], target = 0",
        "output": "true"
      },
      {
        "input": "nums = [2,5,6,0,0,1,2], target = 3",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "nums = [2,5,6,0,0,1,2], target = 0",
        "output": "true"
      },
      {
        "input": "nums = [2,5,6,0,0,1,2], target = 3",
        "output": "false"
      }
    ]
  },
  {
    "id": 82,
    "title": "Remove Duplicates from Sorted List II",
    "slug": "remove-duplicates-from-sorted-list-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given the head of a sorted linked list, delete all nodes that have duplicate numbers, leaving only distinct numbers from the original list. Return the linked list sorted as well. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [1,2,3,3,4,4,5]",
        "output": "[1,2,5]"
      },
      {
        "input": "head = [1,1,1,2,3]",
        "output": "[2,3]"
      }
    ],
    "testcases": [
      {
        "input": "head = [1,2,3,3,4,4,5]",
        "output": "[1,2,5]"
      },
      {
        "input": "head = [1,1,1,2,3]",
        "output": "[2,3]"
      }
    ]
  },
  {
    "id": 83,
    "title": "Remove Duplicates from Sorted List",
    "slug": "remove-duplicates-from-sorted-list",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given the head of a sorted linked list, delete all duplicates such that each element appears only once. Return the linked list sorted as well. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [1,1,2]",
        "output": "[1,2]"
      },
      {
        "input": "head = [1,1,2,3,3]",
        "output": "[1,2,3]"
      }
    ],
    "testcases": [
      {
        "input": "head = [1,1,2]",
        "output": "[1,2]"
      },
      {
        "input": "head = [1,1,2,3,3]",
        "output": "[1,2,3]"
      }
    ]
  },
  {
    "id": 84,
    "title": "Largest Rectangle in Histogram",
    "slug": "largest-rectangle-in-histogram",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "Given an array of integers heights representing the histogram's bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "heights = [2,1,5,6,2,3]",
        "output": "10"
      },
      {
        "input": "heights = [2,4]",
        "output": "4"
      }
    ],
    "testcases": [
      {
        "input": "heights = [2,1,5,6,2,3]",
        "output": "10"
      },
      {
        "input": "heights = [2,4]",
        "output": "4"
      }
    ]
  },
  {
    "id": 85,
    "title": "Maximal Rectangle",
    "slug": "maximal-rectangle",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "Given a rows x cols binary matrix filled with 0's and 1's, find the largest rectangle containing only 1's and return its area. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "matrix = [[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]",
        "output": "6"
      },
      {
        "input": "matrix = [[\"0\"]]",
        "output": "0"
      },
      {
        "input": "matrix = [[\"1\"]]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "matrix = [[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]",
        "output": "6"
      },
      {
        "input": "matrix = [[\"0\"]]",
        "output": "0"
      },
      {
        "input": "matrix = [[\"1\"]]",
        "output": "1"
      }
    ]
  },
  {
    "id": 86,
    "title": "Partition List",
    "slug": "partition-list",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given the head of a linked list and a value x, partition it such that all nodes less than x come before nodes greater than or equal to x. You should preserve the original relative order of the nodes in each of the two partitions. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [1,4,3,2,5,2], x = 3",
        "output": "[1,2,2,4,3,5]"
      },
      {
        "input": "head = [2,1], x = 2",
        "output": "[1,2]"
      }
    ],
    "testcases": [
      {
        "input": "head = [1,4,3,2,5,2], x = 3",
        "output": "[1,2,2,4,3,5]"
      },
      {
        "input": "head = [2,1], x = 2",
        "output": "[1,2]"
      }
    ]
  },
  {
    "id": 87,
    "title": "Scramble String",
    "slug": "scramble-string",
    "difficulty": "Hard",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "We can scramble a string s to get a string t using the following algorithm: Given two strings s1 and s2 of the same length, return true if s2 is a scrambled string of s1, otherwise, return false. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s1 = \"great\", s2 = \"rgeat\"",
        "output": "true"
      },
      {
        "input": "s1 = \"abcde\", s2 = \"caebd\"",
        "output": "false"
      },
      {
        "input": "s1 = \"a\", s2 = \"a\"",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "s1 = \"great\", s2 = \"rgeat\"",
        "output": "true"
      },
      {
        "input": "s1 = \"abcde\", s2 = \"caebd\"",
        "output": "false"
      },
      {
        "input": "s1 = \"a\", s2 = \"a\"",
        "output": "true"
      }
    ]
  },
  {
    "id": 88,
    "title": "Merge Sorted Array",
    "slug": "merge-sorted-array",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, and two integers m and n, representing the number of elements in nums1 and nums2 respectively. Merge nums1 and nums2 into a single array sorted in non-decreasing order. The final sorted array should not be returned by the function, but instead be stored inside the array nums1. To accommodate this, nums1 has a length of m + n, where the first m elements denote the elements that should be merged, and the last n elements are set to 0 and should be ignored. nums2 has a length of n. Example 1: Example 2: Example 3: Constraints: Follow up: Can you come up with an algorithm that runs in O(m + n) time?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3",
        "output": "[1,2,2,3,5,6]"
      },
      {
        "input": "nums1 = [1], m = 1, nums2 = [], n = 0",
        "output": "[1]"
      },
      {
        "input": "nums1 = [0], m = 0, nums2 = [1], n = 1",
        "output": "[1]"
      }
    ],
    "testcases": [
      {
        "input": "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3",
        "output": "[1,2,2,3,5,6]"
      },
      {
        "input": "nums1 = [1], m = 1, nums2 = [], n = 0",
        "output": "[1]"
      },
      {
        "input": "nums1 = [0], m = 0, nums2 = [1], n = 1",
        "output": "[1]"
      }
    ]
  },
  {
    "id": 89,
    "title": "Gray Code",
    "slug": "gray-code",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "An n-bit gray code sequence is a sequence of 2n integers where: Given an integer n, return any valid n-bit gray code sequence. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 2",
        "output": "[0,1,3,2]"
      },
      {
        "input": "n = 1",
        "output": "[0,1]"
      }
    ],
    "testcases": [
      {
        "input": "n = 2",
        "output": "[0,1,3,2]"
      },
      {
        "input": "n = 1",
        "output": "[0,1]"
      }
    ]
  },
  {
    "id": 90,
    "title": "Subsets II",
    "slug": "subsets-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums that may contain duplicates, return all possible subsets (the power set). The solution set must not contain duplicate subsets. Return the solution in any order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,2]",
        "output": "[[],[1],[1,2],[1,2,2],[2],[2,2]]"
      },
      {
        "input": "nums = [0]",
        "output": "[[],[0]]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,2]",
        "output": "[[],[1],[1,2],[1,2,2],[2],[2,2]]"
      },
      {
        "input": "nums = [0]",
        "output": "[[],[0]]"
      }
    ]
  },
  {
    "id": 91,
    "title": "Decode Ways",
    "slug": "decode-ways",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "You have intercepted a secret message encoded as a string of numbers. The message is decoded via the following mapping: \"1\" -> 'A' \"2\" -> 'B' ... \"25\" -> 'Y' \"26\" -> 'Z' However, while decoding the message, you realize that there are many different ways you can decode the message because some codes are contained in other codes (\"2\" and \"5\" vs \"25\"). For example, \"11106\" can be decoded into: Note: there may be strings that are impossible to decode. Given a string s containing only digits, return the number of ways to decode it. If the entire string cannot be decoded in any valid way, return 0. The test cases are generated so that the answer fits in a 32-bit integer. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"12\"",
        "output": "2"
      },
      {
        "input": "s = \"226\"",
        "output": "3"
      },
      {
        "input": "s = \"06\"",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "s = \"12\"",
        "output": "2"
      },
      {
        "input": "s = \"226\"",
        "output": "3"
      },
      {
        "input": "s = \"06\"",
        "output": "0"
      }
    ]
  },
  {
    "id": 92,
    "title": "Reverse Linked List II",
    "slug": "reverse-linked-list-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given the head of a singly linked list and two integers left and right where left <= right, reverse the nodes of the list from position left to position right, and return the reversed list. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5], left = 2, right = 4",
        "output": "[1,4,3,2,5]"
      },
      {
        "input": "head = [5], left = 1, right = 1",
        "output": "[5]"
      }
    ],
    "testcases": [
      {
        "input": "head = [1,2,3,4,5], left = 2, right = 4",
        "output": "[1,4,3,2,5]"
      },
      {
        "input": "head = [5], left = 1, right = 1",
        "output": "[5]"
      }
    ]
  },
  {
    "id": 93,
    "title": "Restore IP Addresses",
    "slug": "restore-ip-addresses",
    "difficulty": "Medium",
    "topics": [
      "strings"
    ],
    "statement": "A valid IP address consists of exactly four integers separated by single dots. Each integer is between 0 and 255 (inclusive) and cannot have leading zeros. Given a string s containing only digits, return all possible valid IP addresses that can be formed by inserting dots into s. You are not allowed to reorder or remove any digits in s. You may return the valid IP addresses in any order. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"25525511135\"",
        "output": "[\"255.255.11.135\",\"255.255.111.35\"]"
      },
      {
        "input": "s = \"0000\"",
        "output": "[\"0.0.0.0\"]"
      },
      {
        "input": "s = \"101023\"",
        "output": "[\"1.0.10.23\",\"1.0.102.3\",\"10.1.0.23\",\"10.10.2.3\",\"101.0.2.3\"]"
      }
    ],
    "testcases": [
      {
        "input": "s = \"25525511135\"",
        "output": "[\"255.255.11.135\",\"255.255.111.35\"]"
      },
      {
        "input": "s = \"0000\"",
        "output": "[\"0.0.0.0\"]"
      },
      {
        "input": "s = \"101023\"",
        "output": "[\"1.0.10.23\",\"1.0.102.3\",\"10.1.0.23\",\"10.10.2.3\",\"101.0.2.3\"]"
      }
    ]
  },
  {
    "id": 94,
    "title": "Binary Tree Inorder Traversal",
    "slug": "binary-tree-inorder-traversal",
    "difficulty": "Easy",
    "topics": [
      "dfs"
    ],
    "statement": "Given the root of a binary tree, return the inorder traversal of its nodes' values. Example 1: Example 2: Example 3: Example 4: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,null,2,3]",
        "output": "[1,3,2]"
      },
      {
        "input": "root = [1,2,3,4,5,null,8,null,null,6,7,9]",
        "output": "[4,2,6,5,7,1,3,9,8]"
      },
      {
        "input": "root = []",
        "output": "[]"
      },
      {
        "input": "root = [1]",
        "output": "[1]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,null,2,3]",
        "output": "[1,3,2]"
      },
      {
        "input": "root = [1,2,3,4,5,null,8,null,null,6,7,9]",
        "output": "[4,2,6,5,7,1,3,9,8]"
      },
      {
        "input": "root = []",
        "output": "[]"
      },
      {
        "input": "root = [1]",
        "output": "[1]"
      }
    ]
  },
  {
    "id": 95,
    "title": "Unique Binary Search Trees II",
    "slug": "unique-binary-search-trees-ii",
    "difficulty": "Medium",
    "topics": [
      "dp"
    ],
    "statement": "Given an integer n, return all the structurally unique BST's (binary search trees), which has exactly n nodes of unique values from 1 to n. Return the answer in any order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 3",
        "output": "[[1,null,2,null,3],[1,null,3,2],[2,1,3],[3,1,null,null,2],[3,2,null,1]]"
      },
      {
        "input": "n = 1",
        "output": "[[1]]"
      }
    ],
    "testcases": [
      {
        "input": "n = 3",
        "output": "[[1,null,2,null,3],[1,null,3,2],[2,1,3],[3,1,null,null,2],[3,2,null,1]]"
      },
      {
        "input": "n = 1",
        "output": "[[1]]"
      }
    ]
  },
  {
    "id": 96,
    "title": "Unique Binary Search Trees",
    "slug": "unique-binary-search-trees",
    "difficulty": "Medium",
    "topics": [
      "math",
      "dp"
    ],
    "statement": "Given an integer n, return the number of structurally unique BST's (binary search trees) which has exactly n nodes of unique values from 1 to n. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 3",
        "output": "5"
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "n = 3",
        "output": "5"
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ]
  },
  {
    "id": 97,
    "title": "Interleaving String",
    "slug": "interleaving-string",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "Given strings s1, s2, and s3, find whether s3 is formed by an interleaving of s1 and s2. An interleaving of two strings s and t is a configuration where s and t are divided into n and m substrings respectively, such that: Note: a + b is the concatenation of strings a and b. Example 1: Example 2: Example 3: Constraints: Follow up: Could you solve it using only O(s2.length) additional memory space?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s1 = \"aabcc\", s2 = \"dbbca\", s3 = \"aadbbcbcac\"",
        "output": "true"
      },
      {
        "input": "s1 = \"aabcc\", s2 = \"dbbca\", s3 = \"aadbbbaccc\"",
        "output": "false"
      },
      {
        "input": "s1 = \"\", s2 = \"\", s3 = \"\"",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "s1 = \"aabcc\", s2 = \"dbbca\", s3 = \"aadbbcbcac\"",
        "output": "true"
      },
      {
        "input": "s1 = \"aabcc\", s2 = \"dbbca\", s3 = \"aadbbbaccc\"",
        "output": "false"
      },
      {
        "input": "s1 = \"\", s2 = \"\", s3 = \"\"",
        "output": "true"
      }
    ]
  },
  {
    "id": 98,
    "title": "Validate Binary Search Tree",
    "slug": "validate-binary-search-tree",
    "difficulty": "Medium",
    "topics": [
      "dfs"
    ],
    "statement": "Given the root of a binary tree, determine if it is a valid binary search tree (BST). A valid BST is defined as follows: Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [2,1,3]",
        "output": "true"
      },
      {
        "input": "root = [5,1,4,null,null,3,6]",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "root = [2,1,3]",
        "output": "true"
      },
      {
        "input": "root = [5,1,4,null,null,3,6]",
        "output": "false"
      }
    ]
  },
  {
    "id": 99,
    "title": "Recover Binary Search Tree",
    "slug": "recover-binary-search-tree",
    "difficulty": "Medium",
    "topics": [
      "dfs"
    ],
    "statement": "You are given the root of a binary search tree (BST), where the values of exactly two nodes of the tree were swapped by mistake. Recover the tree without changing its structure. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,3,null,null,2]",
        "output": "[3,1,null,null,2]"
      },
      {
        "input": "root = [3,1,4,null,null,2]",
        "output": "[2,1,4,null,null,3]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,3,null,null,2]",
        "output": "[3,1,null,null,2]"
      },
      {
        "input": "root = [3,1,4,null,null,2]",
        "output": "[2,1,4,null,null,3]"
      }
    ]
  },
  {
    "id": 100,
    "title": "Same Tree",
    "slug": "same-tree",
    "difficulty": "Easy",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "Given the roots of two binary trees p and q, write a function to check if they are the same or not. Two binary trees are considered the same if they are structurally identical, and the nodes have the same value. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "p = [1,2,3], q = [1,2,3]",
        "output": "true"
      },
      {
        "input": "p = [1,2], q = [1,null,2]",
        "output": "false"
      },
      {
        "input": "p = [1,2,1], q = [1,1,2]",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "p = [1,2,3], q = [1,2,3]",
        "output": "true"
      },
      {
        "input": "p = [1,2], q = [1,null,2]",
        "output": "false"
      },
      {
        "input": "p = [1,2,1], q = [1,1,2]",
        "output": "false"
      }
    ]
  },
  {
    "id": 101,
    "title": "Symmetric Tree",
    "slug": "symmetric-tree",
    "difficulty": "Easy",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center). Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,2,2,3,4,4,3]",
        "output": "true"
      },
      {
        "input": "root = [1,2,2,null,3,null,3]",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,2,2,3,4,4,3]",
        "output": "true"
      },
      {
        "input": "root = [1,2,2,null,3,null,3]",
        "output": "false"
      }
    ]
  },
  {
    "id": 102,
    "title": "Binary Tree Level Order Traversal",
    "slug": "binary-tree-level-order-traversal",
    "difficulty": "Medium",
    "topics": [
      "bfs"
    ],
    "statement": "Given the root of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level). Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "[[3],[9,20],[15,7]]"
      },
      {
        "input": "root = [1]",
        "output": "[[1]]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "[[3],[9,20],[15,7]]"
      },
      {
        "input": "root = [1]",
        "output": "[[1]]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ]
  },
  {
    "id": 103,
    "title": "Binary Tree Zigzag Level Order Traversal",
    "slug": "binary-tree-zigzag-level-order-traversal",
    "difficulty": "Medium",
    "topics": [
      "bfs"
    ],
    "statement": "Given the root of a binary tree, return the zigzag level order traversal of its nodes' values. (i.e., from left to right, then right to left for the next level and alternate between). Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "[[3],[20,9],[15,7]]"
      },
      {
        "input": "root = [1]",
        "output": "[[1]]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "[[3],[20,9],[15,7]]"
      },
      {
        "input": "root = [1]",
        "output": "[[1]]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ]
  },
  {
    "id": 104,
    "title": "Maximum Depth of Binary Tree",
    "slug": "maximum-depth-of-binary-tree",
    "difficulty": "Easy",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "Given the root of a binary tree, return its maximum depth. A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "3"
      },
      {
        "input": "root = [1,null,2]",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "3"
      },
      {
        "input": "root = [1,null,2]",
        "output": "2"
      }
    ]
  },
  {
    "id": 105,
    "title": "Construct Binary Tree from Preorder and Inorder Traversal",
    "slug": "construct-binary-tree-from-preorder-and-inorder-traversal",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given two integer arrays preorder and inorder where preorder is the preorder traversal of a binary tree and inorder is the inorder traversal of the same tree, construct and return the binary tree. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]",
        "output": "[3,9,20,null,null,15,7]"
      },
      {
        "input": "preorder = [-1], inorder = [-1]",
        "output": "[-1]"
      }
    ],
    "testcases": [
      {
        "input": "preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]",
        "output": "[3,9,20,null,null,15,7]"
      },
      {
        "input": "preorder = [-1], inorder = [-1]",
        "output": "[-1]"
      }
    ]
  },
  {
    "id": 106,
    "title": "Construct Binary Tree from Inorder and Postorder Traversal",
    "slug": "construct-binary-tree-from-inorder-and-postorder-traversal",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given two integer arrays inorder and postorder where inorder is the inorder traversal of a binary tree and postorder is the postorder traversal of the same tree, construct and return the binary tree. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]",
        "output": "[3,9,20,null,null,15,7]"
      },
      {
        "input": "inorder = [-1], postorder = [-1]",
        "output": "[-1]"
      }
    ],
    "testcases": [
      {
        "input": "inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]",
        "output": "[3,9,20,null,null,15,7]"
      },
      {
        "input": "inorder = [-1], postorder = [-1]",
        "output": "[-1]"
      }
    ]
  },
  {
    "id": 107,
    "title": "Binary Tree Level Order Traversal II",
    "slug": "binary-tree-level-order-traversal-ii",
    "difficulty": "Medium",
    "topics": [
      "bfs"
    ],
    "statement": "Given the root of a binary tree, return the bottom-up level order traversal of its nodes' values. (i.e., from left to right, level by level from leaf to root). Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "[[15,7],[9,20],[3]]"
      },
      {
        "input": "root = [1]",
        "output": "[[1]]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "[[15,7],[9,20],[3]]"
      },
      {
        "input": "root = [1]",
        "output": "[[1]]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ]
  },
  {
    "id": 108,
    "title": "Convert Sorted Array to Binary Search Tree",
    "slug": "convert-sorted-array-to-binary-search-tree",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums where the elements are sorted in ascending order, convert it to a height-balanced binary search tree. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [-10,-3,0,5,9]",
        "output": "[0,-3,9,-10,null,5]"
      },
      {
        "input": "nums = [1,3]",
        "output": "[3,1]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [-10,-3,0,5,9]",
        "output": "[0,-3,9,-10,null,5]"
      },
      {
        "input": "nums = [1,3]",
        "output": "[3,1]"
      }
    ]
  },
  {
    "id": 109,
    "title": "Convert Sorted List to Binary Search Tree",
    "slug": "convert-sorted-list-to-binary-search-tree",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given the head of a singly linked list where elements are sorted in ascending order, convert it to a height-balanced binary search tree. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [-10,-3,0,5,9]",
        "output": "[0,-3,9,-10,null,5]"
      },
      {
        "input": "head = []",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "head = [-10,-3,0,5,9]",
        "output": "[0,-3,9,-10,null,5]"
      },
      {
        "input": "head = []",
        "output": "[]"
      }
    ]
  },
  {
    "id": 110,
    "title": "Balanced Binary Tree",
    "slug": "balanced-binary-tree",
    "difficulty": "Easy",
    "topics": [
      "dfs"
    ],
    "statement": "Given a binary tree, determine if it is height-balanced. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "true"
      },
      {
        "input": "root = [1,2,2,3,3,null,null,4,4]",
        "output": "false"
      },
      {
        "input": "root = []",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "true"
      },
      {
        "input": "root = [1,2,2,3,3,null,null,4,4]",
        "output": "false"
      },
      {
        "input": "root = []",
        "output": "true"
      }
    ]
  },
  {
    "id": 111,
    "title": "Minimum Depth of Binary Tree",
    "slug": "minimum-depth-of-binary-tree",
    "difficulty": "Easy",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "Given a binary tree, find its minimum depth. The minimum depth is the number of nodes along the shortest path from the root node down to the nearest leaf node. Note: A leaf is a node with no children. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "2"
      },
      {
        "input": "root = [2,null,3,null,4,null,5,null,6]",
        "output": "5"
      }
    ],
    "testcases": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "2"
      },
      {
        "input": "root = [2,null,3,null,4,null,5,null,6]",
        "output": "5"
      }
    ]
  },
  {
    "id": 112,
    "title": "Path Sum",
    "slug": "path-sum",
    "difficulty": "Easy",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "Given the root of a binary tree and an integer targetSum, return true if the tree has a root-to-leaf path such that adding up all the values along the path equals targetSum. A leaf is a node with no children. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22",
        "output": "true"
      },
      {
        "input": "root = [1,2,3], targetSum = 5",
        "output": "false"
      },
      {
        "input": "root = [], targetSum = 0",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22",
        "output": "true"
      },
      {
        "input": "root = [1,2,3], targetSum = 5",
        "output": "false"
      },
      {
        "input": "root = [], targetSum = 0",
        "output": "false"
      }
    ]
  },
  {
    "id": 113,
    "title": "Path Sum II",
    "slug": "path-sum-ii",
    "difficulty": "Medium",
    "topics": [
      "dfs"
    ],
    "statement": "Given the root of a binary tree and an integer targetSum, return all root-to-leaf paths where the sum of the node values in the path equals targetSum. Each path should be returned as a list of the node values, not node references. A root-to-leaf path is a path starting from the root and ending at any leaf node. A leaf is a node with no children. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22",
        "output": "[[5,4,11,2],[5,8,4,5]]"
      },
      {
        "input": "root = [1,2,3], targetSum = 5",
        "output": "[]"
      },
      {
        "input": "root = [1,2], targetSum = 0",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22",
        "output": "[[5,4,11,2],[5,8,4,5]]"
      },
      {
        "input": "root = [1,2,3], targetSum = 5",
        "output": "[]"
      },
      {
        "input": "root = [1,2], targetSum = 0",
        "output": "[]"
      }
    ]
  },
  {
    "id": 114,
    "title": "Flatten Binary Tree to Linked List",
    "slug": "flatten-binary-tree-to-linked-list",
    "difficulty": "Medium",
    "topics": [
      "dfs"
    ],
    "statement": "Given the root of a binary tree, flatten the tree into a \"linked list\": Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,2,5,3,4,null,6]",
        "output": "[1,null,2,null,3,null,4,null,5,null,6]"
      },
      {
        "input": "root = []",
        "output": "[]"
      },
      {
        "input": "root = [0]",
        "output": "[0]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,2,5,3,4,null,6]",
        "output": "[1,null,2,null,3,null,4,null,5,null,6]"
      },
      {
        "input": "root = []",
        "output": "[]"
      },
      {
        "input": "root = [0]",
        "output": "[0]"
      }
    ]
  },
  {
    "id": 115,
    "title": "Distinct Subsequences",
    "slug": "distinct-subsequences",
    "difficulty": "Hard",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "Given two strings s and t, return the number of distinct subsequences of s which equals t. The test cases are generated so that the answer fits on a 32-bit signed integer. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"rabbbit\", t = \"rabbit\"",
        "output": "3"
      },
      {
        "input": "s = \"babgbag\", t = \"bag\"",
        "output": "5"
      }
    ],
    "testcases": [
      {
        "input": "s = \"rabbbit\", t = \"rabbit\"",
        "output": "3"
      },
      {
        "input": "s = \"babgbag\", t = \"bag\"",
        "output": "5"
      }
    ]
  },
  {
    "id": 116,
    "title": "Populating Next Right Pointers in Each Node",
    "slug": "populating-next-right-pointers-in-each-node",
    "difficulty": "Medium",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "You are given a perfect binary tree where all leaves are on the same level, and every parent has two children. The binary tree has the following definition: Populate each next pointer to point to its next right node. If there is no next right node, the next pointer should be set to NULL. Initially, all next pointers are set to NULL. Example 1: Example 2: Constraints: Follow-up:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,2,3,4,5,6,7]",
        "output": "[1,#,2,3,#,4,5,6,7,#]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,2,3,4,5,6,7]",
        "output": "[1,#,2,3,#,4,5,6,7,#]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ]
  },
  {
    "id": 117,
    "title": "Populating Next Right Pointers in Each Node II",
    "slug": "populating-next-right-pointers-in-each-node-ii",
    "difficulty": "Medium",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "Given a binary tree Populate each next pointer to point to its next right node. If there is no next right node, the next pointer should be set to NULL. Initially, all next pointers are set to NULL. Example 1: Example 2: Constraints: Follow-up:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,2,3,4,5,null,7]",
        "output": "[1,#,2,3,#,4,5,7,#]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,2,3,4,5,null,7]",
        "output": "[1,#,2,3,#,4,5,7,#]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ]
  },
  {
    "id": 118,
    "title": "Pascal's Triangle",
    "slug": "pascals-triangle",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "Given an integer numRows, return the first numRows of Pascal's triangle. In Pascal's triangle, each number is the sum of the two numbers directly above it as shown: Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "numRows = 5",
        "output": "[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]"
      },
      {
        "input": "numRows = 1",
        "output": "[[1]]"
      }
    ],
    "testcases": [
      {
        "input": "numRows = 5",
        "output": "[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]"
      },
      {
        "input": "numRows = 1",
        "output": "[[1]]"
      }
    ]
  },
  {
    "id": 119,
    "title": "Pascal's Triangle II",
    "slug": "pascals-triangle-ii",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "Given an integer rowIndex, return the rowIndexth (0-indexed) row of the Pascal's triangle. In Pascal's triangle, each number is the sum of the two numbers directly above it as shown: Example 1: Example 2: Example 3: Constraints: Follow up: Could you optimize your algorithm to use only O(rowIndex) extra space?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "rowIndex = 3",
        "output": "[1,3,3,1]"
      },
      {
        "input": "rowIndex = 0",
        "output": "[1]"
      },
      {
        "input": "rowIndex = 1",
        "output": "[1,1]"
      }
    ],
    "testcases": [
      {
        "input": "rowIndex = 3",
        "output": "[1,3,3,1]"
      },
      {
        "input": "rowIndex = 0",
        "output": "[1]"
      },
      {
        "input": "rowIndex = 1",
        "output": "[1,1]"
      }
    ]
  },
  {
    "id": 120,
    "title": "Triangle",
    "slug": "triangle",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "Given a triangle array, return the minimum path sum from top to bottom. For each step, you may move to an adjacent number of the row below. More formally, if you are on index i on the current row, you may move to either index i or index i + 1 on the next row. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]",
        "output": "11"
      },
      {
        "input": "triangle = [[-10]]",
        "output": "-10"
      }
    ],
    "testcases": [
      {
        "input": "triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]",
        "output": "11"
      },
      {
        "input": "triangle = [[-10]]",
        "output": "-10"
      }
    ]
  },
  {
    "id": 121,
    "title": "Best Time to Buy and Sell Stock",
    "slug": "best-time-to-buy-and-sell-stock",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "prices = [7,1,5,3,6,4]",
        "output": "5"
      },
      {
        "input": "prices = [7,6,4,3,1]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "prices = [7,1,5,3,6,4]",
        "output": "5"
      },
      {
        "input": "prices = [7,6,4,3,1]",
        "output": "0"
      }
    ]
  },
  {
    "id": 122,
    "title": "Best Time to Buy and Sell Stock II",
    "slug": "best-time-to-buy-and-sell-stock-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp",
      "greedy"
    ],
    "statement": "You are given an integer array prices where prices[i] is the price of a given stock on the ith day. On each day, you may decide to buy and/or sell the stock. You can only hold at most one share of the stock at any time. However, you can buy it then immediately sell it on the same day. Find and return the maximum profit you can achieve. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "prices = [7,1,5,3,6,4]",
        "output": "7"
      },
      {
        "input": "prices = [1,2,3,4,5]",
        "output": "4"
      },
      {
        "input": "prices = [7,6,4,3,1]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "prices = [7,1,5,3,6,4]",
        "output": "7"
      },
      {
        "input": "prices = [1,2,3,4,5]",
        "output": "4"
      },
      {
        "input": "prices = [7,6,4,3,1]",
        "output": "0"
      }
    ]
  },
  {
    "id": 123,
    "title": "Best Time to Buy and Sell Stock III",
    "slug": "best-time-to-buy-and-sell-stock-iii",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "You are given an array prices where prices[i] is the price of a given stock on the ith day. Find the maximum profit you can achieve. You may complete at most two transactions. Note: You may not engage in multiple transactions simultaneously (i.e., you must sell the stock before you buy again). Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "prices = [3,3,5,0,0,3,1,4]",
        "output": "6"
      },
      {
        "input": "prices = [1,2,3,4,5]",
        "output": "4"
      },
      {
        "input": "prices = [7,6,4,3,1]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "prices = [3,3,5,0,0,3,1,4]",
        "output": "6"
      },
      {
        "input": "prices = [1,2,3,4,5]",
        "output": "4"
      },
      {
        "input": "prices = [7,6,4,3,1]",
        "output": "0"
      }
    ]
  },
  {
    "id": 124,
    "title": "Binary Tree Maximum Path Sum",
    "slug": "binary-tree-maximum-path-sum",
    "difficulty": "Hard",
    "topics": [
      "dp",
      "dfs"
    ],
    "statement": "A path in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge connecting them. A node can only appear in the sequence at most once. Note that the path does not need to pass through the root. The path sum of a path is the sum of the node's values in the path. Given the root of a binary tree, return the maximum path sum of any non-empty path. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,2,3]",
        "output": "6"
      },
      {
        "input": "root = [-10,9,20,null,null,15,7]",
        "output": "42"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,2,3]",
        "output": "6"
      },
      {
        "input": "root = [-10,9,20,null,null,15,7]",
        "output": "42"
      }
    ]
  },
  {
    "id": 125,
    "title": "Valid Palindrome",
    "slug": "valid-palindrome",
    "difficulty": "Easy",
    "topics": [
      "strings"
    ],
    "statement": "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers. Given a string s, return true if it is a palindrome, or false otherwise. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"A man, a plan, a canal: Panama\"",
        "output": "true"
      },
      {
        "input": "s = \"race a car\"",
        "output": "false"
      },
      {
        "input": "s = \" \"",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "s = \"A man, a plan, a canal: Panama\"",
        "output": "true"
      },
      {
        "input": "s = \"race a car\"",
        "output": "false"
      },
      {
        "input": "s = \" \"",
        "output": "true"
      }
    ]
  },
  {
    "id": 126,
    "title": "Word Ladder II",
    "slug": "word-ladder-ii",
    "difficulty": "Hard",
    "topics": [
      "hash",
      "strings",
      "bfs"
    ],
    "statement": "A transformation sequence from word beginWord to word endWord using a dictionary wordList is a sequence of words beginWord -> s1 -> s2 -> ... -> sk such that: Given two words, beginWord and endWord, and a dictionary wordList, return all the shortest transformation sequences from beginWord to endWord, or an empty list if no such sequence exists. Each sequence should be returned as a list of the words [beginWord, s1, s2, ..., sk]. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]",
        "output": "[[\"hit\",\"hot\",\"dot\",\"dog\",\"cog\"],[\"hit\",\"hot\",\"lot\",\"log\",\"cog\"]]"
      },
      {
        "input": "beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\"]",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]",
        "output": "[[\"hit\",\"hot\",\"dot\",\"dog\",\"cog\"],[\"hit\",\"hot\",\"lot\",\"log\",\"cog\"]]"
      },
      {
        "input": "beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\"]",
        "output": "[]"
      }
    ]
  },
  {
    "id": 127,
    "title": "Word Ladder",
    "slug": "word-ladder",
    "difficulty": "Hard",
    "topics": [
      "hash",
      "strings",
      "bfs"
    ],
    "statement": "A transformation sequence from word beginWord to word endWord using a dictionary wordList is a sequence of words beginWord -> s1 -> s2 -> ... -> sk such that: Given two words, beginWord and endWord, and a dictionary wordList, return the number of words in the shortest transformation sequence from beginWord to endWord, or 0 if no such sequence exists. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]",
        "output": "5"
      },
      {
        "input": "beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\"]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]",
        "output": "5"
      },
      {
        "input": "beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\"]",
        "output": "0"
      }
    ]
  },
  {
    "id": 128,
    "title": "Longest Consecutive Sequence",
    "slug": "longest-consecutive-sequence",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence. You must write an algorithm that runs in O(n) time. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [100,4,200,1,3,2]",
        "output": "4"
      },
      {
        "input": "nums = [0,3,7,2,5,8,4,6,0,1]",
        "output": "9"
      },
      {
        "input": "nums = [1,0,1,2]",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "nums = [100,4,200,1,3,2]",
        "output": "4"
      },
      {
        "input": "nums = [0,3,7,2,5,8,4,6,0,1]",
        "output": "9"
      },
      {
        "input": "nums = [1,0,1,2]",
        "output": "3"
      }
    ]
  },
  {
    "id": 129,
    "title": "Sum Root to Leaf Numbers",
    "slug": "sum-root-to-leaf-numbers",
    "difficulty": "Medium",
    "topics": [
      "dfs"
    ],
    "statement": "You are given the root of a binary tree containing digits from 0 to 9 only. Each root-to-leaf path in the tree represents a number. Return the total sum of all root-to-leaf numbers. Test cases are generated so that the answer will fit in a 32-bit integer. A leaf node is a node with no children. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,2,3]",
        "output": "25"
      },
      {
        "input": "root = [4,9,0,5,1]",
        "output": "1026"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,2,3]",
        "output": "25"
      },
      {
        "input": "root = [4,9,0,5,1]",
        "output": "1026"
      }
    ]
  },
  {
    "id": 130,
    "title": "Surrounded Regions",
    "slug": "surrounded-regions",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dfs",
      "bfs"
    ],
    "statement": "You are given an m x n matrix board containing letters 'X' and 'O', capture regions that are surrounded: To capture a surrounded region, replace all 'O's with 'X's in-place within the original board. You do not need to return anything. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "board = [[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"O\",\"X\"],[\"X\",\"X\",\"O\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]",
        "output": "[[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]"
      },
      {
        "input": "board = [[\"X\"]]",
        "output": "[[\"X\"]]"
      }
    ],
    "testcases": [
      {
        "input": "board = [[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"O\",\"X\"],[\"X\",\"X\",\"O\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]",
        "output": "[[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]"
      },
      {
        "input": "board = [[\"X\"]]",
        "output": "[[\"X\"]]"
      }
    ]
  },
  {
    "id": 131,
    "title": "Palindrome Partitioning",
    "slug": "palindrome-partitioning",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "Given a string s, partition s such that every substring of the partition is a palindrome. Return all possible palindrome partitioning of s. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"aab\"",
        "output": "[[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]"
      },
      {
        "input": "s = \"a\"",
        "output": "[[\"a\"]]"
      }
    ],
    "testcases": [
      {
        "input": "s = \"aab\"",
        "output": "[[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]"
      },
      {
        "input": "s = \"a\"",
        "output": "[[\"a\"]]"
      }
    ]
  },
  {
    "id": 132,
    "title": "Palindrome Partitioning II",
    "slug": "palindrome-partitioning-ii",
    "difficulty": "Hard",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "Given a string s, partition s such that every substring of the partition is a palindrome. Return the minimum cuts needed for a palindrome partitioning of s. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"aab\"",
        "output": "1"
      },
      {
        "input": "s = \"a\"",
        "output": "0"
      },
      {
        "input": "s = \"ab\"",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "s = \"aab\"",
        "output": "1"
      },
      {
        "input": "s = \"a\"",
        "output": "0"
      },
      {
        "input": "s = \"ab\"",
        "output": "1"
      }
    ]
  },
  {
    "id": 133,
    "title": "Clone Graph",
    "slug": "clone-graph",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "dfs",
      "bfs",
      "graphs"
    ],
    "statement": "Given a reference of a node in a connected undirected graph. Return a deep copy (clone) of the graph. Each node in the graph contains a value (int) and a list (List[Node]) of its neighbors. Test case format: For simplicity, each node's value is the same as the node's index (1-indexed). For example, the first node with val == 1, the second node with val == 2, and so on. The graph is represented in the test case using an adjacency list. An adjacency list is a collection of unordered lists used to represent a finite graph. Each list describes the set of neighbors of a node in the graph. The given node will always be the first node with val = 1. You must return the copy of the given node as a reference to the cloned graph. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "adjList = [[2,4],[1,3],[2,4],[1,3]]",
        "output": "[[2,4],[1,3],[2,4],[1,3]]"
      },
      {
        "input": "adjList = [[]]",
        "output": "[[]]"
      },
      {
        "input": "adjList = []",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "adjList = [[2,4],[1,3],[2,4],[1,3]]",
        "output": "[[2,4],[1,3],[2,4],[1,3]]"
      },
      {
        "input": "adjList = [[]]",
        "output": "[[]]"
      },
      {
        "input": "adjList = []",
        "output": "[]"
      }
    ]
  },
  {
    "id": 134,
    "title": "Gas Station",
    "slug": "gas-station",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "There are n gas stations along a circular route, where the amount of gas at the ith station is gas[i]. You have a car with an unlimited gas tank and it costs cost[i] of gas to travel from the ith station to its next (i + 1)th station. You begin the journey with an empty tank at one of the gas stations. Given two integer arrays gas and cost, return the starting gas station's index if you can travel around the circuit once in the clockwise direction, otherwise return -1. If there exists a solution, it is guaranteed to be unique. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
        "output": "3"
      },
      {
        "input": "gas = [2,3,4], cost = [3,4,3]",
        "output": "-1"
      }
    ],
    "testcases": [
      {
        "input": "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
        "output": "3"
      },
      {
        "input": "gas = [2,3,4], cost = [3,4,3]",
        "output": "-1"
      }
    ]
  },
  {
    "id": 135,
    "title": "Candy",
    "slug": "candy",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "There are n children standing in a line. Each child is assigned a rating value given in the integer array ratings. You are giving candies to these children subjected to the following requirements: Return the minimum number of candies you need to have to distribute the candies to the children. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "ratings = [1,0,2]",
        "output": "5"
      },
      {
        "input": "ratings = [1,2,2]",
        "output": "4"
      }
    ],
    "testcases": [
      {
        "input": "ratings = [1,0,2]",
        "output": "5"
      },
      {
        "input": "ratings = [1,2,2]",
        "output": "4"
      }
    ]
  },
  {
    "id": 136,
    "title": "Single Number",
    "slug": "single-number",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given a non-empty array of integers nums, every element appears twice except for one. Find that single one. You must implement a solution with a linear runtime complexity and use only constant extra space. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [2,2,1]",
        "output": "1"
      },
      {
        "input": "nums = [4,1,2,1,2]",
        "output": "4"
      },
      {
        "input": "nums = [1]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "nums = [2,2,1]",
        "output": "1"
      },
      {
        "input": "nums = [4,1,2,1,2]",
        "output": "4"
      },
      {
        "input": "nums = [1]",
        "output": "1"
      }
    ]
  },
  {
    "id": 137,
    "title": "Single Number II",
    "slug": "single-number-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums where every element appears three times except for one, which appears exactly once. Find the single element and return it. You must implement a solution with a linear runtime complexity and use only constant extra space. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [2,2,3,2]",
        "output": "3"
      },
      {
        "input": "nums = [0,1,0,1,0,1,99]",
        "output": "99"
      }
    ],
    "testcases": [
      {
        "input": "nums = [2,2,3,2]",
        "output": "3"
      },
      {
        "input": "nums = [0,1,0,1,0,1,99]",
        "output": "99"
      }
    ]
  },
  {
    "id": 138,
    "title": "Copy List with Random Pointer",
    "slug": "copy-list-with-random-pointer",
    "difficulty": "Medium",
    "topics": [
      "hash"
    ],
    "statement": "A linked list of length n is given such that each node contains an additional random pointer, which could point to any node in the list, or null. Construct a deep copy of the list. The deep copy should consist of exactly n brand new nodes, where each new node has its value set to the value of its corresponding original node. Both the next and random pointer of the new nodes should point to new nodes in the copied list such that the pointers in the original list and copied list represent the same list state. None of the pointers in the new list should point to nodes in the original list. For example, if there are two nodes X and Y in the original list, where X.random --> Y, then for the corresponding two nodes x and y in the copied list, x.random --> y. Return the head of the copied linked list. The linked list is represented in the input/output as a list of n nodes. Each node is represented as a pair of [val, random_index] where: Your code will only be given the head of the original linked list. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [[7,null],[13,0],[11,4],[10,2],[1,0]]",
        "output": "[[7,null],[13,0],[11,4],[10,2],[1,0]]"
      },
      {
        "input": "head = [[1,1],[2,1]]",
        "output": "[[1,1],[2,1]]"
      },
      {
        "input": "head = [[3,null],[3,0],[3,null]]",
        "output": "[[3,null],[3,0],[3,null]]"
      }
    ],
    "testcases": [
      {
        "input": "head = [[7,null],[13,0],[11,4],[10,2],[1,0]]",
        "output": "[[7,null],[13,0],[11,4],[10,2],[1,0]]"
      },
      {
        "input": "head = [[1,1],[2,1]]",
        "output": "[[1,1],[2,1]]"
      },
      {
        "input": "head = [[3,null],[3,0],[3,null]]",
        "output": "[[3,null],[3,0],[3,null]]"
      }
    ]
  },
  {
    "id": 139,
    "title": "Word Break",
    "slug": "word-break",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash",
      "strings",
      "dp"
    ],
    "statement": "Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words. Note that the same word in the dictionary may be reused multiple times in the segmentation. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"leetcode\", wordDict = [\"leet\",\"code\"]",
        "output": "true"
      },
      {
        "input": "s = \"applepenapple\", wordDict = [\"apple\",\"pen\"]",
        "output": "true"
      },
      {
        "input": "s = \"catsandog\", wordDict = [\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "s = \"leetcode\", wordDict = [\"leet\",\"code\"]",
        "output": "true"
      },
      {
        "input": "s = \"applepenapple\", wordDict = [\"apple\",\"pen\"]",
        "output": "true"
      },
      {
        "input": "s = \"catsandog\", wordDict = [\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]",
        "output": "false"
      }
    ]
  },
  {
    "id": 140,
    "title": "Word Break II",
    "slug": "word-break-ii",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "hash",
      "strings",
      "dp"
    ],
    "statement": "Given a string s and a dictionary of strings wordDict, add spaces in s to construct a sentence where each word is a valid dictionary word. Return all such possible sentences in any order. Note that the same word in the dictionary may be reused multiple times in the segmentation. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"catsanddog\", wordDict = [\"cat\",\"cats\",\"and\",\"sand\",\"dog\"]",
        "output": "[\"cats and dog\",\"cat sand dog\"]"
      },
      {
        "input": "s = \"pineapplepenapple\", wordDict = [\"apple\",\"pen\",\"applepen\",\"pine\",\"pineapple\"]",
        "output": "[\"pine apple pen apple\",\"pineapple pen apple\",\"pine applepen apple\"]"
      },
      {
        "input": "s = \"catsandog\", wordDict = [\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "s = \"catsanddog\", wordDict = [\"cat\",\"cats\",\"and\",\"sand\",\"dog\"]",
        "output": "[\"cats and dog\",\"cat sand dog\"]"
      },
      {
        "input": "s = \"pineapplepenapple\", wordDict = [\"apple\",\"pen\",\"applepen\",\"pine\",\"pineapple\"]",
        "output": "[\"pine apple pen apple\",\"pineapple pen apple\",\"pine applepen apple\"]"
      },
      {
        "input": "s = \"catsandog\", wordDict = [\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]",
        "output": "[]"
      }
    ]
  },
  {
    "id": 141,
    "title": "Linked List Cycle",
    "slug": "linked-list-cycle",
    "difficulty": "Easy",
    "topics": [
      "hash"
    ],
    "statement": "Given head, the head of a linked list, determine if the linked list has a cycle in it. There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer. Internally, pos is used to denote the index of the node that tail's next pointer is connected to. Note that pos is not passed as a parameter. Return true if there is a cycle in the linked list. Otherwise, return false. Example 1: Example 2: Example 3: Constraints: Follow up: Can you solve it using O(1) (i.e. constant) memory?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [3,2,0,-4], pos = 1",
        "output": "true"
      },
      {
        "input": "head = [1,2], pos = 0",
        "output": "true"
      },
      {
        "input": "head = [1], pos = -1",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "head = [3,2,0,-4], pos = 1",
        "output": "true"
      },
      {
        "input": "head = [1,2], pos = 0",
        "output": "true"
      },
      {
        "input": "head = [1], pos = -1",
        "output": "false"
      }
    ]
  },
  {
    "id": 142,
    "title": "Linked List Cycle II",
    "slug": "linked-list-cycle-ii",
    "difficulty": "Medium",
    "topics": [
      "hash"
    ],
    "statement": "Given the head of a linked list, return the node where the cycle begins. If there is no cycle, return null. There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer. Internally, pos is used to denote the index of the node that tail's next pointer is connected to (0-indexed). It is -1 if there is no cycle. Note that pos is not passed as a parameter. Do not modify the linked list. Example 1: Example 2: Example 3: Constraints: Follow up: Can you solve it using O(1) (i.e. constant) memory?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [3,2,0,-4], pos = 1",
        "output": "tail connects to node index 1"
      },
      {
        "input": "head = [1,2], pos = 0",
        "output": "tail connects to node index 0"
      },
      {
        "input": "head = [1], pos = -1",
        "output": "no cycle"
      }
    ],
    "testcases": [
      {
        "input": "head = [3,2,0,-4], pos = 1",
        "output": "tail connects to node index 1"
      },
      {
        "input": "head = [1,2], pos = 0",
        "output": "tail connects to node index 0"
      },
      {
        "input": "head = [1], pos = -1",
        "output": "no cycle"
      }
    ]
  },
  {
    "id": 143,
    "title": "Reorder List",
    "slug": "reorder-list",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "You are given the head of a singly linked-list. The list can be represented as: Reorder the list to be on the following form: You may not modify the values in the list's nodes. Only nodes themselves may be changed. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [1,2,3,4]",
        "output": "[1,4,2,3]"
      },
      {
        "input": "head = [1,2,3,4,5]",
        "output": "[1,5,2,4,3]"
      }
    ],
    "testcases": [
      {
        "input": "head = [1,2,3,4]",
        "output": "[1,4,2,3]"
      },
      {
        "input": "head = [1,2,3,4,5]",
        "output": "[1,5,2,4,3]"
      }
    ]
  },
  {
    "id": 144,
    "title": "Binary Tree Preorder Traversal",
    "slug": "binary-tree-preorder-traversal",
    "difficulty": "Easy",
    "topics": [
      "dfs"
    ],
    "statement": "Given the root of a binary tree, return the preorder traversal of its nodes' values. Example 1: Example 2: Example 3: Example 4: Constraints: Follow up: Recursive solution is trivial, could you do it iteratively?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,null,2,3]",
        "output": "[1,2,3]"
      },
      {
        "input": "root = [1,2,3,4,5,null,8,null,null,6,7,9]",
        "output": "[1,2,4,5,6,7,3,8,9]"
      },
      {
        "input": "root = []",
        "output": "[]"
      },
      {
        "input": "root = [1]",
        "output": "[1]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,null,2,3]",
        "output": "[1,2,3]"
      },
      {
        "input": "root = [1,2,3,4,5,null,8,null,null,6,7,9]",
        "output": "[1,2,4,5,6,7,3,8,9]"
      },
      {
        "input": "root = []",
        "output": "[]"
      },
      {
        "input": "root = [1]",
        "output": "[1]"
      }
    ]
  },
  {
    "id": 145,
    "title": "Binary Tree Postorder Traversal",
    "slug": "binary-tree-postorder-traversal",
    "difficulty": "Easy",
    "topics": [
      "dfs"
    ],
    "statement": "Given the root of a binary tree, return the postorder traversal of its nodes' values. Example 1: Example 2: Example 3: Example 4: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,null,2,3]",
        "output": "[3,2,1]"
      },
      {
        "input": "root = [1,2,3,4,5,null,8,null,null,6,7,9]",
        "output": "[4,6,7,5,2,9,8,3,1]"
      },
      {
        "input": "root = []",
        "output": "[]"
      },
      {
        "input": "root = [1]",
        "output": "[1]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,null,2,3]",
        "output": "[3,2,1]"
      },
      {
        "input": "root = [1,2,3,4,5,null,8,null,null,6,7,9]",
        "output": "[4,6,7,5,2,9,8,3,1]"
      },
      {
        "input": "root = []",
        "output": "[]"
      },
      {
        "input": "root = [1]",
        "output": "[1]"
      }
    ]
  },
  {
    "id": 146,
    "title": "LRU Cache",
    "slug": "lru-cache",
    "difficulty": "Medium",
    "topics": [
      "hash"
    ],
    "statement": "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement the LRUCache class: The functions get and put must each run in O(1) average time complexity. Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 147,
    "title": "Insertion Sort List",
    "slug": "insertion-sort-list",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given the head of a singly linked list, sort the list using insertion sort, and return the sorted list's head. The steps of the insertion sort algorithm: The following is a graphical example of the insertion sort algorithm. The partially sorted list (black) initially contains only the first element in the list. One element (red) is removed from the input data and inserted in-place into the sorted list with each iteration. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [4,2,1,3]",
        "output": "[1,2,3,4]"
      },
      {
        "input": "head = [-1,5,3,4,0]",
        "output": "[-1,0,3,4,5]"
      }
    ],
    "testcases": [
      {
        "input": "head = [4,2,1,3]",
        "output": "[1,2,3,4]"
      },
      {
        "input": "head = [-1,5,3,4,0]",
        "output": "[-1,0,3,4,5]"
      }
    ]
  },
  {
    "id": 148,
    "title": "Sort List",
    "slug": "sort-list",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given the head of a linked list, return the list after sorting it in ascending order. Example 1: Example 2: Example 3: Constraints: Follow up: Can you sort the linked list in O(n logn) time and O(1) memory (i.e. constant space)?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [4,2,1,3]",
        "output": "[1,2,3,4]"
      },
      {
        "input": "head = [-1,5,3,4,0]",
        "output": "[-1,0,3,4,5]"
      },
      {
        "input": "head = []",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "head = [4,2,1,3]",
        "output": "[1,2,3,4]"
      },
      {
        "input": "head = [-1,5,3,4,0]",
        "output": "[-1,0,3,4,5]"
      },
      {
        "input": "head = []",
        "output": "[]"
      }
    ]
  },
  {
    "id": 149,
    "title": "Max Points on a Line",
    "slug": "max-points-on-a-line",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "hash",
      "math"
    ],
    "statement": "Given an array of points where points[i] = [xi, yi] represents a point on the X-Y plane, return the maximum number of points that lie on the same straight line. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "points = [[1,1],[2,2],[3,3]]",
        "output": "3"
      },
      {
        "input": "points = [[1,1],[3,2],[5,3],[4,1],[2,3],[1,4]]",
        "output": "4"
      }
    ],
    "testcases": [
      {
        "input": "points = [[1,1],[2,2],[3,3]]",
        "output": "3"
      },
      {
        "input": "points = [[1,1],[3,2],[5,3],[4,1],[2,3],[1,4]]",
        "output": "4"
      }
    ]
  },
  {
    "id": 150,
    "title": "Evaluate Reverse Polish Notation",
    "slug": "evaluate-reverse-polish-notation",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math"
    ],
    "statement": "You are given an array of strings tokens that represents an arithmetic expression in a Reverse Polish Notation. Evaluate the expression. Return an integer that represents the value of the expression. Note that: Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "tokens = [\"2\",\"1\",\"+\",\"3\",\"*\"]",
        "output": "9"
      },
      {
        "input": "tokens = [\"4\",\"13\",\"5\",\"/\",\"+\"]",
        "output": "6"
      },
      {
        "input": "tokens = [\"10\",\"6\",\"9\",\"3\",\"+\",\"-11\",\"*\",\"/\",\"*\",\"17\",\"+\",\"5\",\"+\"]",
        "output": "22"
      }
    ],
    "testcases": [
      {
        "input": "tokens = [\"2\",\"1\",\"+\",\"3\",\"*\"]",
        "output": "9"
      },
      {
        "input": "tokens = [\"4\",\"13\",\"5\",\"/\",\"+\"]",
        "output": "6"
      },
      {
        "input": "tokens = [\"10\",\"6\",\"9\",\"3\",\"+\",\"-11\",\"*\",\"/\",\"*\",\"17\",\"+\",\"5\",\"+\"]",
        "output": "22"
      }
    ]
  },
  {
    "id": 151,
    "title": "Reverse Words in a String",
    "slug": "reverse-words-in-a-string",
    "difficulty": "Medium",
    "topics": [
      "strings"
    ],
    "statement": "Given an input string s, reverse the order of the words. A word is defined as a sequence of non-space characters. The words in s will be separated by at least one space. Return a string of the words in reverse order concatenated by a single space. Note that s may contain leading or trailing spaces or multiple spaces between two words. The returned string should only have a single space separating the words. Do not include any extra spaces. Example 1: Example 2: Example 3: Constraints: Follow-up: If the string data type is mutable in your language, can you solve it in-place with O(1) extra space?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"the sky is blue\"",
        "output": "\"blue is sky the\""
      },
      {
        "input": "s = \"  hello world  \"",
        "output": "\"world hello\""
      },
      {
        "input": "s = \"a good   example\"",
        "output": "\"example good a\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"the sky is blue\"",
        "output": "\"blue is sky the\""
      },
      {
        "input": "s = \"  hello world  \"",
        "output": "\"world hello\""
      },
      {
        "input": "s = \"a good   example\"",
        "output": "\"example good a\""
      }
    ]
  },
  {
    "id": 152,
    "title": "Maximum Product Subarray",
    "slug": "maximum-product-subarray",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "Given an integer array nums, find a subarray that has the largest product, and return the product. The test cases are generated so that the answer will fit in a 32-bit integer. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [2,3,-2,4]",
        "output": "6"
      },
      {
        "input": "nums = [-2,0,-1]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "nums = [2,3,-2,4]",
        "output": "6"
      },
      {
        "input": "nums = [-2,0,-1]",
        "output": "0"
      }
    ]
  },
  {
    "id": 153,
    "title": "Find Minimum in Rotated Sorted Array",
    "slug": "find-minimum-in-rotated-sorted-array",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Suppose an array of length n sorted in ascending order is rotated between 1 and n times. For example, the array nums = [0,1,2,4,5,6,7] might become: Notice that rotating an array [a[0], a[1], a[2], ..., a[n-1]] 1 time results in the array [a[n-1], a[0], a[1], a[2], ..., a[n-2]]. Given the sorted rotated array nums of unique elements, return the minimum element of this array. You must write an algorithm that runs in O(log n) time. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [3,4,5,1,2]",
        "output": "1"
      },
      {
        "input": "nums = [4,5,6,7,0,1,2]",
        "output": "0"
      },
      {
        "input": "nums = [11,13,15,17]",
        "output": "11"
      }
    ],
    "testcases": [
      {
        "input": "nums = [3,4,5,1,2]",
        "output": "1"
      },
      {
        "input": "nums = [4,5,6,7,0,1,2]",
        "output": "0"
      },
      {
        "input": "nums = [11,13,15,17]",
        "output": "11"
      }
    ]
  },
  {
    "id": 154,
    "title": "Find Minimum in Rotated Sorted Array II",
    "slug": "find-minimum-in-rotated-sorted-array-ii",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "Suppose an array of length n sorted in ascending order is rotated between 1 and n times. For example, the array nums = [0,1,4,4,5,6,7] might become: Notice that rotating an array [a[0], a[1], a[2], ..., a[n-1]] 1 time results in the array [a[n-1], a[0], a[1], a[2], ..., a[n-2]]. Given the sorted rotated array nums that may contain duplicates, return the minimum element of this array. You must decrease the overall operation steps as much as possible. Example 1: Example 2: Constraints: Follow up: This problem is similar to Find Minimum in Rotated Sorted Array, but nums may contain duplicates. Would this affect the runtime complexity? How and why?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,3,5]",
        "output": "1"
      },
      {
        "input": "nums = [2,2,2,0,1]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,3,5]",
        "output": "1"
      },
      {
        "input": "nums = [2,2,2,0,1]",
        "output": "0"
      }
    ]
  },
  {
    "id": 155,
    "title": "Min Stack",
    "slug": "min-stack",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time. Implement the MinStack class: You must implement a solution with O(1) time complexity for each function. Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 156,
    "title": "Intersection of Two Linked Lists",
    "slug": "intersection-of-two-linked-lists",
    "difficulty": "Easy",
    "topics": [
      "hash"
    ],
    "statement": "Given the heads of two singly linked-lists headA and headB, return the node at which the two lists intersect. If the two linked lists have no intersection at all, return null. For example, the following two linked lists begin to intersect at node c1: The test cases are generated such that there are no cycles anywhere in the entire linked structure. Note that the linked lists must retain their original structure after the function returns. Custom Judge: The inputs to the judge are given as follows (your program is not given these inputs): The judge will then create the linked structure based on these inputs and pass the two heads, headA and headB to your program. If you correctly return the intersected node, then your solution will be accepted. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "intersectVal = 8, listA = [4,1,8,4,5], listB = [5,6,1,8,4,5], skipA = 2, skipB = 3",
        "output": "Intersected at '8'"
      },
      {
        "input": "intersectVal = 2, listA = [1,9,1,2,4], listB = [3,2,4], skipA = 3, skipB = 1",
        "output": "Intersected at '2'"
      },
      {
        "input": "intersectVal = 0, listA = [2,6,4], listB = [1,5], skipA = 3, skipB = 2",
        "output": "No intersection"
      }
    ],
    "testcases": [
      {
        "input": "intersectVal = 8, listA = [4,1,8,4,5], listB = [5,6,1,8,4,5], skipA = 2, skipB = 3",
        "output": "Intersected at '8'"
      },
      {
        "input": "intersectVal = 2, listA = [1,9,1,2,4], listB = [3,2,4], skipA = 3, skipB = 1",
        "output": "Intersected at '2'"
      },
      {
        "input": "intersectVal = 0, listA = [2,6,4], listB = [1,5], skipA = 3, skipB = 2",
        "output": "No intersection"
      }
    ]
  },
  {
    "id": 157,
    "title": "Find Peak Element",
    "slug": "find-peak-element",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "A peak element is an element that is strictly greater than its neighbors. Given a 0-indexed integer array nums, find a peak element, and return its index. If the array contains multiple peaks, return the index to any of the peaks. You may imagine that nums[-1] = nums[n] = -∞. In other words, an element is always considered to be strictly greater than a neighbor that is outside the array. You must write an algorithm that runs in O(log n) time. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "2"
      },
      {
        "input": "nums = [1,2,1,3,5,6,4]",
        "output": "5"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "2"
      },
      {
        "input": "nums = [1,2,1,3,5,6,4]",
        "output": "5"
      }
    ]
  },
  {
    "id": 158,
    "title": "Maximum Gap",
    "slug": "maximum-gap",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums, return the maximum difference between two successive elements in its sorted form. If the array contains less than two elements, return 0. You must write an algorithm that runs in linear time and uses linear extra space. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [3,6,9,1]",
        "output": "3"
      },
      {
        "input": "nums = [10]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "nums = [3,6,9,1]",
        "output": "3"
      },
      {
        "input": "nums = [10]",
        "output": "0"
      }
    ]
  },
  {
    "id": 159,
    "title": "Compare Version Numbers",
    "slug": "compare-version-numbers",
    "difficulty": "Medium",
    "topics": [
      "strings"
    ],
    "statement": "Given two version strings, version1 and version2, compare them. A version string consists of revisions separated by dots '.'. The value of the revision is its integer conversion ignoring leading zeros. To compare version strings, compare their revision values in left-to-right order. If one of the version strings has fewer revisions, treat the missing revision values as 0. Return the following: Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "version1 = \"1.2\", version2 = \"1.10\"",
        "output": "-1"
      },
      {
        "input": "version1 = \"1.01\", version2 = \"1.001\"",
        "output": "0"
      },
      {
        "input": "version1 = \"1.0\", version2 = \"1.0.0.0\"",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "version1 = \"1.2\", version2 = \"1.10\"",
        "output": "-1"
      },
      {
        "input": "version1 = \"1.01\", version2 = \"1.001\"",
        "output": "0"
      },
      {
        "input": "version1 = \"1.0\", version2 = \"1.0.0.0\"",
        "output": "0"
      }
    ]
  },
  {
    "id": 160,
    "title": "Fraction to Recurring Decimal",
    "slug": "fraction-to-recurring-decimal",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "math",
      "strings"
    ],
    "statement": "Given two integers representing the numerator and denominator of a fraction, return the fraction in string format. If the fractional part is repeating, enclose the repeating part in parentheses. If multiple answers are possible, return any of them. It is guaranteed that the length of the answer string is less than 104 for all the given inputs. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "numerator = 1, denominator = 2",
        "output": "\"0.5\""
      },
      {
        "input": "numerator = 2, denominator = 1",
        "output": "\"2\""
      },
      {
        "input": "numerator = 4, denominator = 333",
        "output": "\"0.(012)\""
      }
    ],
    "testcases": [
      {
        "input": "numerator = 1, denominator = 2",
        "output": "\"0.5\""
      },
      {
        "input": "numerator = 2, denominator = 1",
        "output": "\"2\""
      },
      {
        "input": "numerator = 4, denominator = 333",
        "output": "\"0.(012)\""
      }
    ]
  },
  {
    "id": 161,
    "title": "Two Sum II - Input Array Is Sorted",
    "slug": "two-sum-ii-input-array-is-sorted",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers such that they add up to a specific target number. Let these two numbers be numbers[index1] and numbers[index2] where 1 <= index1 < index2 <= numbers.length. Return the indices of the two numbers, index1 and index2, added by one as an integer array [index1, index2] of length 2. The tests are generated such that there is exactly one solution. You may not use the same element twice. Your solution must use only constant extra space. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "numbers = [2,7,11,15], target = 9",
        "output": "[1,2]"
      },
      {
        "input": "numbers = [2,3,4], target = 6",
        "output": "[1,3]"
      },
      {
        "input": "numbers = [-1,0], target = -1",
        "output": "[1,2]"
      }
    ],
    "testcases": [
      {
        "input": "numbers = [2,7,11,15], target = 9",
        "output": "[1,2]"
      },
      {
        "input": "numbers = [2,3,4], target = 6",
        "output": "[1,3]"
      },
      {
        "input": "numbers = [-1,0], target = -1",
        "output": "[1,2]"
      }
    ]
  },
  {
    "id": 162,
    "title": "Excel Sheet Column Title",
    "slug": "excel-sheet-column-title",
    "difficulty": "Easy",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Given an integer columnNumber, return its corresponding column title as it appears in an Excel sheet. For example: Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "columnNumber = 1",
        "output": "\"A\""
      },
      {
        "input": "columnNumber = 28",
        "output": "\"AB\""
      },
      {
        "input": "columnNumber = 701",
        "output": "\"ZY\""
      }
    ],
    "testcases": [
      {
        "input": "columnNumber = 1",
        "output": "\"A\""
      },
      {
        "input": "columnNumber = 28",
        "output": "\"AB\""
      },
      {
        "input": "columnNumber = 701",
        "output": "\"ZY\""
      }
    ]
  },
  {
    "id": 163,
    "title": "Majority Element",
    "slug": "majority-element",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an array nums of size n, return the majority element. The majority element is the element that appears more than ⌊n / 2⌋ times. You may assume that the majority element always exists in the array. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [3,2,3]",
        "output": "3"
      },
      {
        "input": "nums = [2,2,1,1,1,2,2]",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "nums = [3,2,3]",
        "output": "3"
      },
      {
        "input": "nums = [2,2,1,1,1,2,2]",
        "output": "2"
      }
    ]
  },
  {
    "id": 164,
    "title": "Excel Sheet Column Number",
    "slug": "excel-sheet-column-number",
    "difficulty": "Easy",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Given a string columnTitle that represents the column title as appears in an Excel sheet, return its corresponding column number. For example: Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "columnTitle = \"A\"",
        "output": "1"
      },
      {
        "input": "columnTitle = \"AB\"",
        "output": "28"
      },
      {
        "input": "columnTitle = \"ZY\"",
        "output": "701"
      }
    ],
    "testcases": [
      {
        "input": "columnTitle = \"A\"",
        "output": "1"
      },
      {
        "input": "columnTitle = \"AB\"",
        "output": "28"
      },
      {
        "input": "columnTitle = \"ZY\"",
        "output": "701"
      }
    ]
  },
  {
    "id": 165,
    "title": "Factorial Trailing Zeroes",
    "slug": "factorial-trailing-zeroes",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "Given an integer n, return the number of trailing zeroes in n!. Note that n! = n * (n - 1) * (n - 2) * ... * 3 * 2 * 1. Example 1: Example 2: Example 3: Constraints: Follow up: Could you write a solution that works in logarithmic time complexity?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 3",
        "output": "0"
      },
      {
        "input": "n = 5",
        "output": "1"
      },
      {
        "input": "n = 0",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "n = 3",
        "output": "0"
      },
      {
        "input": "n = 5",
        "output": "1"
      },
      {
        "input": "n = 0",
        "output": "0"
      }
    ]
  },
  {
    "id": 166,
    "title": "Binary Search Tree Iterator",
    "slug": "binary-search-tree-iterator",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Implement the BSTIterator class that represents an iterator over the in-order traversal of a binary search tree (BST): Notice that by initializing the pointer to a non-existent smallest number, the first call to next() will return the smallest element in the BST. You may assume that next() calls will always be valid. That is, there will be at least a next number in the in-order traversal when next() is called. Example 1: Constraints: Follow up:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 167,
    "title": "Dungeon Game",
    "slug": "dungeon-game",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "The demons had captured the princess and imprisoned her in the bottom-right corner of a dungeon. The dungeon consists of m x n rooms laid out in a 2D grid. Our valiant knight was initially positioned in the top-left room and must fight his way through dungeon to rescue the princess. The knight has an initial health point represented by a positive integer. If at any point his health point drops to 0 or below, he dies immediately. Some of the rooms are guarded by demons (represented by negative integers), so the knight loses health upon entering these rooms; other rooms are either empty (represented as 0) or contain magic orbs that increase the knight's health (represented by positive integers). To reach the princess as quickly as possible, the knight decides to move only rightward or downward in each step. Return the knight's minimum initial health so that he can rescue the princess. Note that any room can contain threats or power-ups, even the first room the knight enters and the bottom-right room where the princess is imprisoned. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "dungeon = [[-2,-3,3],[-5,-10,1],[10,30,-5]]",
        "output": "7"
      },
      {
        "input": "dungeon = [[0]]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "dungeon = [[-2,-3,3],[-5,-10,1],[10,30,-5]]",
        "output": "7"
      },
      {
        "input": "dungeon = [[0]]",
        "output": "1"
      }
    ]
  },
  {
    "id": 168,
    "title": "Combine Two Tables",
    "slug": "combine-two-tables",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Person Table: Address Write a solution to report the first name, last name, city, and state of each person in the Person table. If the address of a personId is not present in the Address table, report null instead. Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Person table:\n+----------+----------+-----------+\n| personId | lastName | firstName |\n+----------+----------+-----------+\n| 1        | Wang     | Allen     |\n| 2        | Alice    | Bob       |\n+----------+----------+-----------+\nAddress table:\n+-----------+----------+---------------+------------+\n| addressId | personId | city          | state      |\n+-----------+----------+---------------+------------+\n| 1         | 2        | New York City | New York   |\n| 2         | 3        | Leetcode      | California |\n+-----------+----------+---------------+------------+",
        "output": "+-----------+----------+---------------+----------+\n| firstName | lastName | city          | state    |\n+-----------+----------+---------------+----------+\n| Allen     | Wang     | Null          | Null     |\n| Bob       | Alice    | New York City | New York |\n+-----------+----------+---------------+----------+"
      }
    ],
    "testcases": [
      {
        "input": "Person table:\n+----------+----------+-----------+\n| personId | lastName | firstName |\n+----------+----------+-----------+\n| 1        | Wang     | Allen     |\n| 2        | Alice    | Bob       |\n+----------+----------+-----------+\nAddress table:\n+-----------+----------+---------------+------------+\n| addressId | personId | city          | state      |\n+-----------+----------+---------------+------------+\n| 1         | 2        | New York City | New York   |\n| 2         | 3        | Leetcode      | California |\n+-----------+----------+---------------+------------+",
        "output": "+-----------+----------+---------------+----------+\n| firstName | lastName | city          | state    |\n+-----------+----------+---------------+----------+\n| Allen     | Wang     | Null          | Null     |\n| Bob       | Alice    | New York City | New York |\n+-----------+----------+---------------+----------+"
      }
    ]
  },
  {
    "id": 169,
    "title": "Second Highest Salary",
    "slug": "second-highest-salary",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Employee Write a solution to find the second highest distinct salary from the Employee table. If there is no second highest salary, return null (return None in Pandas). The result format is in the following example. Example 1: Example 2:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Employee table:\n+----+--------+\n| id | salary |\n+----+--------+\n| 1  | 100    |\n| 2  | 200    |\n| 3  | 300    |\n+----+--------+",
        "output": "+---------------------+\n| SecondHighestSalary |\n+---------------------+\n| 200                 |\n+---------------------+"
      },
      {
        "input": "Employee table:\n+----+--------+\n| id | salary |\n+----+--------+\n| 1  | 100    |\n+----+--------+",
        "output": "+---------------------+\n| SecondHighestSalary |\n+---------------------+\n| null                |\n+---------------------+"
      }
    ],
    "testcases": [
      {
        "input": "Employee table:\n+----+--------+\n| id | salary |\n+----+--------+\n| 1  | 100    |\n| 2  | 200    |\n| 3  | 300    |\n+----+--------+",
        "output": "+---------------------+\n| SecondHighestSalary |\n+---------------------+\n| 200                 |\n+---------------------+"
      },
      {
        "input": "Employee table:\n+----+--------+\n| id | salary |\n+----+--------+\n| 1  | 100    |\n+----+--------+",
        "output": "+---------------------+\n| SecondHighestSalary |\n+---------------------+\n| null                |\n+---------------------+"
      }
    ]
  },
  {
    "id": 170,
    "title": "Nth Highest Salary",
    "slug": "nth-highest-salary",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Employee Write a solution to find the nth highest distinct salary from the Employee table. If there are less than n distinct salaries, return null. The result format is in the following example. Example 1: Example 2:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Employee table:\n+----+--------+\n| id | salary |\n+----+--------+\n| 1  | 100    |\n| 2  | 200    |\n| 3  | 300    |\n+----+--------+\nn = 2",
        "output": "+------------------------+\n| getNthHighestSalary(2) |\n+------------------------+\n| 200                    |\n+------------------------+"
      },
      {
        "input": "Employee table:\n+----+--------+\n| id | salary |\n+----+--------+\n| 1  | 100    |\n+----+--------+\nn = 2",
        "output": "+------------------------+\n| getNthHighestSalary(2) |\n+------------------------+\n| null                   |\n+------------------------+"
      }
    ],
    "testcases": [
      {
        "input": "Employee table:\n+----+--------+\n| id | salary |\n+----+--------+\n| 1  | 100    |\n| 2  | 200    |\n| 3  | 300    |\n+----+--------+\nn = 2",
        "output": "+------------------------+\n| getNthHighestSalary(2) |\n+------------------------+\n| 200                    |\n+------------------------+"
      },
      {
        "input": "Employee table:\n+----+--------+\n| id | salary |\n+----+--------+\n| 1  | 100    |\n+----+--------+\nn = 2",
        "output": "+------------------------+\n| getNthHighestSalary(2) |\n+------------------------+\n| null                   |\n+------------------------+"
      }
    ]
  },
  {
    "id": 171,
    "title": "Rank Scores",
    "slug": "rank-scores",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Scores Write a solution to find the rank of the scores. The ranking should be calculated according to the following rules: Return the result table ordered by score in descending order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Scores table:\n+----+-------+\n| id | score |\n+----+-------+\n| 1  | 3.50  |\n| 2  | 3.65  |\n| 3  | 4.00  |\n| 4  | 3.85  |\n| 5  | 4.00  |\n| 6  | 3.65  |\n+----+-------+",
        "output": "+-------+------+\n| score | rank |\n+-------+------+\n| 4.00  | 1    |\n| 4.00  | 1    |\n| 3.85  | 2    |\n| 3.65  | 3    |\n| 3.65  | 3    |\n| 3.50  | 4    |\n+-------+------+"
      }
    ],
    "testcases": [
      {
        "input": "Scores table:\n+----+-------+\n| id | score |\n+----+-------+\n| 1  | 3.50  |\n| 2  | 3.65  |\n| 3  | 4.00  |\n| 4  | 3.85  |\n| 5  | 4.00  |\n| 6  | 3.65  |\n+----+-------+",
        "output": "+-------+------+\n| score | rank |\n+-------+------+\n| 4.00  | 1    |\n| 4.00  | 1    |\n| 3.85  | 2    |\n| 3.65  | 3    |\n| 3.65  | 3    |\n| 3.50  | 4    |\n+-------+------+"
      }
    ]
  },
  {
    "id": 172,
    "title": "Largest Number",
    "slug": "largest-number",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "strings",
      "greedy"
    ],
    "statement": "Given a list of non-negative integers nums, arrange them such that they form the largest number and return it. Since the result may be very large, so you need to return a string instead of an integer. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [10,2]",
        "output": "\"210\""
      },
      {
        "input": "nums = [3,30,34,5,9]",
        "output": "\"9534330\""
      }
    ],
    "testcases": [
      {
        "input": "nums = [10,2]",
        "output": "\"210\""
      },
      {
        "input": "nums = [3,30,34,5,9]",
        "output": "\"9534330\""
      }
    ]
  },
  {
    "id": 173,
    "title": "Consecutive Numbers",
    "slug": "consecutive-numbers",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Logs Find all numbers that appear at least three times consecutively. Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Logs table:\n+----+-----+\n| id | num |\n+----+-----+\n| 1  | 1   |\n| 2  | 1   |\n| 3  | 1   |\n| 4  | 2   |\n| 5  | 1   |\n| 6  | 2   |\n| 7  | 2   |\n+----+-----+",
        "output": "+-----------------+\n| ConsecutiveNums |\n+-----------------+\n| 1               |\n+-----------------+"
      }
    ],
    "testcases": [
      {
        "input": "Logs table:\n+----+-----+\n| id | num |\n+----+-----+\n| 1  | 1   |\n| 2  | 1   |\n| 3  | 1   |\n| 4  | 2   |\n| 5  | 1   |\n| 6  | 2   |\n| 7  | 2   |\n+----+-----+",
        "output": "+-----------------+\n| ConsecutiveNums |\n+-----------------+\n| 1               |\n+-----------------+"
      }
    ]
  },
  {
    "id": 174,
    "title": "Employees Earning More Than Their Managers",
    "slug": "employees-earning-more-than-their-managers",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Employee Write a solution to find the employees who earn more than their managers. Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Employee table:\n+----+-------+--------+-----------+\n| id | name  | salary | managerId |\n+----+-------+--------+-----------+\n| 1  | Joe   | 70000  | 3         |\n| 2  | Henry | 80000  | 4         |\n| 3  | Sam   | 60000  | Null      |\n| 4  | Max   | 90000  | Null      |\n+----+-------+--------+-----------+",
        "output": "+----------+\n| Employee |\n+----------+\n| Joe      |\n+----------+"
      }
    ],
    "testcases": [
      {
        "input": "Employee table:\n+----+-------+--------+-----------+\n| id | name  | salary | managerId |\n+----+-------+--------+-----------+\n| 1  | Joe   | 70000  | 3         |\n| 2  | Henry | 80000  | 4         |\n| 3  | Sam   | 60000  | Null      |\n| 4  | Max   | 90000  | Null      |\n+----+-------+--------+-----------+",
        "output": "+----------+\n| Employee |\n+----------+\n| Joe      |\n+----------+"
      }
    ]
  },
  {
    "id": 175,
    "title": "Duplicate Emails",
    "slug": "duplicate-emails",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Person Write a solution to report all the duplicate emails. Note that it's guaranteed that the email field is not NULL. Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Person table:\n+----+---------+\n| id | email   |\n+----+---------+\n| 1  | a@b.com |\n| 2  | c@d.com |\n| 3  | a@b.com |\n+----+---------+",
        "output": "+---------+\n| Email   |\n+---------+\n| a@b.com |\n+---------+"
      }
    ],
    "testcases": [
      {
        "input": "Person table:\n+----+---------+\n| id | email   |\n+----+---------+\n| 1  | a@b.com |\n| 2  | c@d.com |\n| 3  | a@b.com |\n+----+---------+",
        "output": "+---------+\n| Email   |\n+---------+\n| a@b.com |\n+---------+"
      }
    ]
  },
  {
    "id": 176,
    "title": "Customers Who Never Order",
    "slug": "customers-who-never-order",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Customers Table: Orders Write a solution to find all customers who never order anything. Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Customers table:\n+----+-------+\n| id | name  |\n+----+-------+\n| 1  | Joe   |\n| 2  | Henry |\n| 3  | Sam   |\n| 4  | Max   |\n+----+-------+\nOrders table:\n+----+------------+\n| id | customerId |\n+----+------------+\n| 1  | 3          |\n| 2  | 1          |\n+----+------------+",
        "output": "+-----------+\n| Customers |\n+-----------+\n| Henry     |\n| Max       |\n+-----------+"
      }
    ],
    "testcases": [
      {
        "input": "Customers table:\n+----+-------+\n| id | name  |\n+----+-------+\n| 1  | Joe   |\n| 2  | Henry |\n| 3  | Sam   |\n| 4  | Max   |\n+----+-------+\nOrders table:\n+----+------------+\n| id | customerId |\n+----+------------+\n| 1  | 3          |\n| 2  | 1          |\n+----+------------+",
        "output": "+-----------+\n| Customers |\n+-----------+\n| Henry     |\n| Max       |\n+-----------+"
      }
    ]
  },
  {
    "id": 177,
    "title": "Department Highest Salary",
    "slug": "department-highest-salary",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Employee Table: Department Write a solution to find employees who have the highest salary in each of the departments. Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Employee table:\n+----+-------+--------+--------------+\n| id | name  | salary | departmentId |\n+----+-------+--------+--------------+\n| 1  | Joe   | 70000  | 1            |\n| 2  | Jim   | 90000  | 1            |\n| 3  | Henry | 80000  | 2            |\n| 4  | Sam   | 60000  | 2            |\n| 5  | Max   | 90000  | 1            |\n+----+-------+--------+--------------+\nDepartment table:\n+----+-------+\n| id | name  |\n+----+-------+\n| 1  | IT    |\n| 2  | Sales |\n+----+-------+",
        "output": "+------------+----------+--------+\n| Department | Employee | Salary |\n+------------+----------+--------+\n| IT         | Jim      | 90000  |\n| Sales      | Henry    | 80000  |\n| IT         | Max      | 90000  |\n+------------+----------+--------+"
      }
    ],
    "testcases": [
      {
        "input": "Employee table:\n+----+-------+--------+--------------+\n| id | name  | salary | departmentId |\n+----+-------+--------+--------------+\n| 1  | Joe   | 70000  | 1            |\n| 2  | Jim   | 90000  | 1            |\n| 3  | Henry | 80000  | 2            |\n| 4  | Sam   | 60000  | 2            |\n| 5  | Max   | 90000  | 1            |\n+----+-------+--------+--------------+\nDepartment table:\n+----+-------+\n| id | name  |\n+----+-------+\n| 1  | IT    |\n| 2  | Sales |\n+----+-------+",
        "output": "+------------+----------+--------+\n| Department | Employee | Salary |\n+------------+----------+--------+\n| IT         | Jim      | 90000  |\n| Sales      | Henry    | 80000  |\n| IT         | Max      | 90000  |\n+------------+----------+--------+"
      }
    ]
  },
  {
    "id": 178,
    "title": "Department Top Three Salaries",
    "slug": "department-top-three-salaries",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Employee Table: Department A company's executives are interested in seeing who earns the most money in each of the company's departments. A high earner in a department is an employee who has a salary in the top three unique salaries for that department. Write a solution to find the employees who are high earners in each of the departments. Return the result table in any order. The result format is in the following example. Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Employee table:\n+----+-------+--------+--------------+\n| id | name  | salary | departmentId |\n+----+-------+--------+--------------+\n| 1  | Joe   | 85000  | 1            |\n| 2  | Henry | 80000  | 2            |\n| 3  | Sam   | 60000  | 2            |\n| 4  | Max   | 90000  | 1            |\n| 5  | Janet | 69000  | 1            |\n| 6  | Randy | 85000  | 1            |\n| 7  | Will  | 70000  | 1            |\n+----+-------+--------+--------------+\nDepartment table:\n+----+-------+\n| id | name  |\n+----+-------+\n| 1  | IT    |\n| 2  | Sales |\n+----+-------+",
        "output": "+------------+----------+--------+\n| Department | Employee | Salary |\n+------------+----------+--------+\n| IT         | Max      | 90000  |\n| IT         | Joe      | 85000  |\n| IT         | Randy    | 85000  |\n| IT         | Will     | 70000  |\n| Sales      | Henry    | 80000  |\n| Sales      | Sam      | 60000  |\n+------------+----------+--------+"
      }
    ],
    "testcases": [
      {
        "input": "Employee table:\n+----+-------+--------+--------------+\n| id | name  | salary | departmentId |\n+----+-------+--------+--------------+\n| 1  | Joe   | 85000  | 1            |\n| 2  | Henry | 80000  | 2            |\n| 3  | Sam   | 60000  | 2            |\n| 4  | Max   | 90000  | 1            |\n| 5  | Janet | 69000  | 1            |\n| 6  | Randy | 85000  | 1            |\n| 7  | Will  | 70000  | 1            |\n+----+-------+--------+--------------+\nDepartment table:\n+----+-------+\n| id | name  |\n+----+-------+\n| 1  | IT    |\n| 2  | Sales |\n+----+-------+",
        "output": "+------------+----------+--------+\n| Department | Employee | Salary |\n+------------+----------+--------+\n| IT         | Max      | 90000  |\n| IT         | Joe      | 85000  |\n| IT         | Randy    | 85000  |\n| IT         | Will     | 70000  |\n| Sales      | Henry    | 80000  |\n| Sales      | Sam      | 60000  |\n+------------+----------+--------+"
      }
    ]
  },
  {
    "id": 179,
    "title": "Repeated DNA Sequences",
    "slug": "repeated-dna-sequences",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "The DNA sequence is composed of a series of nucleotides abbreviated as 'A', 'C', 'G', and 'T'. When studying DNA, it is useful to identify repeated sequences within the DNA. Given a string s that represents a DNA sequence, return all the 10-letter-long sequences (substrings) that occur more than once in a DNA molecule. You may return the answer in any order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT\"",
        "output": "[\"AAAAACCCCC\",\"CCCCCAAAAA\"]"
      },
      {
        "input": "s = \"AAAAAAAAAAAAA\"",
        "output": "[\"AAAAAAAAAA\"]"
      }
    ],
    "testcases": [
      {
        "input": "s = \"AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT\"",
        "output": "[\"AAAAACCCCC\",\"CCCCCAAAAA\"]"
      },
      {
        "input": "s = \"AAAAAAAAAAAAA\"",
        "output": "[\"AAAAAAAAAA\"]"
      }
    ]
  },
  {
    "id": 180,
    "title": "Best Time to Buy and Sell Stock IV",
    "slug": "best-time-to-buy-and-sell-stock-iv",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "You are given an integer array prices where prices[i] is the price of a given stock on the ith day, and an integer k. Find the maximum profit you can achieve. You may complete at most k transactions: i.e. you may buy at most k times and sell at most k times. Note: You may not engage in multiple transactions simultaneously (i.e., you must sell the stock before you buy again). Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "k = 2, prices = [2,4,1]",
        "output": "2"
      },
      {
        "input": "k = 2, prices = [3,2,6,5,0,3]",
        "output": "7"
      }
    ],
    "testcases": [
      {
        "input": "k = 2, prices = [2,4,1]",
        "output": "2"
      },
      {
        "input": "k = 2, prices = [3,2,6,5,0,3]",
        "output": "7"
      }
    ]
  },
  {
    "id": 181,
    "title": "Rotate Array",
    "slug": "rotate-array",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math"
    ],
    "statement": "Given an integer array nums, rotate the array to the right by k steps, where k is non-negative. Example 1: Example 2: Constraints: Follow up:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3,4,5,6,7], k = 3",
        "output": "[5,6,7,1,2,3,4]"
      },
      {
        "input": "nums = [-1,-100,3,99], k = 2",
        "output": "[3,99,-1,-100]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3,4,5,6,7], k = 3",
        "output": "[5,6,7,1,2,3,4]"
      },
      {
        "input": "nums = [-1,-100,3,99], k = 2",
        "output": "[3,99,-1,-100]"
      }
    ]
  },
  {
    "id": 182,
    "title": "Reverse Bits",
    "slug": "reverse-bits",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Reverse bits of a given 32 bits unsigned integer. Note: Example 1: Example 2: Constraints: Follow up: If this function is called many times, how would you optimize it?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 43261596",
        "output": "964176192"
      },
      {
        "input": "n = 2147483644",
        "output": "1073741822"
      }
    ],
    "testcases": [
      {
        "input": "n = 43261596",
        "output": "964176192"
      },
      {
        "input": "n = 2147483644",
        "output": "1073741822"
      }
    ]
  },
  {
    "id": 183,
    "title": "Number of 1 Bits",
    "slug": "number-of-1-bits",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given a positive integer n, write a function that returns the number of set bits in its binary representation (also known as the Hamming weight). Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 11",
        "output": "3"
      },
      {
        "input": "n = 128",
        "output": "1"
      },
      {
        "input": "n = 2147483645",
        "output": "30"
      }
    ],
    "testcases": [
      {
        "input": "n = 11",
        "output": "3"
      },
      {
        "input": "n = 128",
        "output": "1"
      },
      {
        "input": "n = 2147483645",
        "output": "30"
      }
    ]
  },
  {
    "id": 184,
    "title": "Word Frequency",
    "slug": "word-frequency",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Write a bash script to calculate the frequency of each word in a text file words.txt. For simplicity sake, you may assume: Example: Assume that words.txt has the following content: Your script should output the following, sorted by descending frequency: Note:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 185,
    "title": "Valid Phone Numbers",
    "slug": "valid-phone-numbers",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given a text file file.txt that contains a list of phone numbers (one per line), write a one-liner bash script to print all valid phone numbers. You may assume that a valid phone number must appear in one of the following two formats: (xxx) xxx-xxxx or xxx-xxx-xxxx. (x means a digit) You may also assume each line in the text file must not contain leading or trailing white spaces. Example: Assume that file.txt has the following content: Your script should output the following valid phone numbers:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 186,
    "title": "Transpose File",
    "slug": "transpose-file",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given a text file file.txt, transpose its content. You may assume that each row has the same number of columns, and each field is separated by the ' ' character. Example: If file.txt has the following content: Output the following:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 187,
    "title": "Tenth Line",
    "slug": "tenth-line",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given a text file file.txt, print just the 10th line of the file. Example: Assume that file.txt has the following content: Your script should output the tenth line, which is:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 188,
    "title": "Delete Duplicate Emails",
    "slug": "delete-duplicate-emails",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Person Write a solution to delete all duplicate emails, keeping only one unique email with the smallest id. For SQL users, please note that you are supposed to write a DELETE statement and not a SELECT one. For Pandas users, please note that you are supposed to modify Person in place. After running your script, the answer shown is the Person table. The driver will first compile and run your piece of code and then show the Person table. The final order of the Person table does not matter. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Person table:\n+----+------------------+\n| id | email            |\n+----+------------------+\n| 1  | john@example.com |\n| 2  | bob@example.com  |\n| 3  | john@example.com |\n+----+------------------+",
        "output": "+----+------------------+\n| id | email            |\n+----+------------------+\n| 1  | john@example.com |\n| 2  | bob@example.com  |\n+----+------------------+"
      }
    ],
    "testcases": [
      {
        "input": "Person table:\n+----+------------------+\n| id | email            |\n+----+------------------+\n| 1  | john@example.com |\n| 2  | bob@example.com  |\n| 3  | john@example.com |\n+----+------------------+",
        "output": "+----+------------------+\n| id | email            |\n+----+------------------+\n| 1  | john@example.com |\n| 2  | bob@example.com  |\n+----+------------------+"
      }
    ]
  },
  {
    "id": 189,
    "title": "Rising Temperature",
    "slug": "rising-temperature",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Weather Write a solution to find all dates' id with higher temperatures compared to its previous dates (yesterday). Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Weather table:\n+----+------------+-------------+\n| id | recordDate | temperature |\n+----+------------+-------------+\n| 1  | 2015-01-01 | 10          |\n| 2  | 2015-01-02 | 25          |\n| 3  | 2015-01-03 | 20          |\n| 4  | 2015-01-04 | 30          |\n+----+------------+-------------+",
        "output": "+----+\n| id |\n+----+\n| 2  |\n| 4  |\n+----+"
      }
    ],
    "testcases": [
      {
        "input": "Weather table:\n+----+------------+-------------+\n| id | recordDate | temperature |\n+----+------------+-------------+\n| 1  | 2015-01-01 | 10          |\n| 2  | 2015-01-02 | 25          |\n| 3  | 2015-01-03 | 20          |\n| 4  | 2015-01-04 | 30          |\n+----+------------+-------------+",
        "output": "+----+\n| id |\n+----+\n| 2  |\n| 4  |\n+----+"
      }
    ]
  },
  {
    "id": 190,
    "title": "House Robber",
    "slug": "house-robber",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night. Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "4"
      },
      {
        "input": "nums = [2,7,9,3,1]",
        "output": "12"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "4"
      },
      {
        "input": "nums = [2,7,9,3,1]",
        "output": "12"
      }
    ]
  },
  {
    "id": 191,
    "title": "Binary Tree Right Side View",
    "slug": "binary-tree-right-side-view",
    "difficulty": "Medium",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "Given the root of a binary tree, imagine yourself standing on the right side of it, return the values of the nodes you can see ordered from top to bottom. Example 1: Example 2: Example 3: Example 4: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,2,3,null,5,null,4]",
        "output": "[1,3,4]"
      },
      {
        "input": "root = [1,2,3,4,null,null,null,5]",
        "output": "[1,3,4,5]"
      },
      {
        "input": "root = [1,null,3]",
        "output": "[1,3]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,2,3,null,5,null,4]",
        "output": "[1,3,4]"
      },
      {
        "input": "root = [1,2,3,4,null,null,null,5]",
        "output": "[1,3,4,5]"
      },
      {
        "input": "root = [1,null,3]",
        "output": "[1,3]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ]
  },
  {
    "id": 192,
    "title": "Number of Islands",
    "slug": "number-of-islands",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dfs",
      "bfs"
    ],
    "statement": "Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "grid = [\n  [\"1\",\"1\",\"1\",\"1\",\"0\"],\n  [\"1\",\"1\",\"0\",\"1\",\"0\"],\n  [\"1\",\"1\",\"0\",\"0\",\"0\"],\n  [\"0\",\"0\",\"0\",\"0\",\"0\"]\n]",
        "output": "1"
      },
      {
        "input": "grid = [\n  [\"1\",\"1\",\"0\",\"0\",\"0\"],\n  [\"1\",\"1\",\"0\",\"0\",\"0\"],\n  [\"0\",\"0\",\"1\",\"0\",\"0\"],\n  [\"0\",\"0\",\"0\",\"1\",\"1\"]\n]",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "grid = [\n  [\"1\",\"1\",\"1\",\"1\",\"0\"],\n  [\"1\",\"1\",\"0\",\"1\",\"0\"],\n  [\"1\",\"1\",\"0\",\"0\",\"0\"],\n  [\"0\",\"0\",\"0\",\"0\",\"0\"]\n]",
        "output": "1"
      },
      {
        "input": "grid = [\n  [\"1\",\"1\",\"0\",\"0\",\"0\"],\n  [\"1\",\"1\",\"0\",\"0\",\"0\"],\n  [\"0\",\"0\",\"1\",\"0\",\"0\"],\n  [\"0\",\"0\",\"0\",\"1\",\"1\"]\n]",
        "output": "3"
      }
    ]
  },
  {
    "id": 193,
    "title": "Bitwise AND of Numbers Range",
    "slug": "bitwise-and-of-numbers-range",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given two integers left and right that represent the range [left, right], return the bitwise AND of all numbers in this range, inclusive. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "left = 5, right = 7",
        "output": "4"
      },
      {
        "input": "left = 0, right = 0",
        "output": "0"
      },
      {
        "input": "left = 1, right = 2147483647",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "left = 5, right = 7",
        "output": "4"
      },
      {
        "input": "left = 0, right = 0",
        "output": "0"
      },
      {
        "input": "left = 1, right = 2147483647",
        "output": "0"
      }
    ]
  },
  {
    "id": 194,
    "title": "Happy Number",
    "slug": "happy-number",
    "difficulty": "Easy",
    "topics": [
      "hash",
      "math"
    ],
    "statement": "Write an algorithm to determine if a number n is happy. A happy number is a number defined by the following process: Return true if n is a happy number, and false if not. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 19",
        "output": "true"
      },
      {
        "input": "n = 2",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "n = 19",
        "output": "true"
      },
      {
        "input": "n = 2",
        "output": "false"
      }
    ]
  },
  {
    "id": 195,
    "title": "Remove Linked List Elements",
    "slug": "remove-linked-list-elements",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given the head of a linked list and an integer val, remove all the nodes of the linked list that has Node.val == val, and return the new head. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [1,2,6,3,4,5,6], val = 6",
        "output": "[1,2,3,4,5]"
      },
      {
        "input": "head = [], val = 1",
        "output": "[]"
      },
      {
        "input": "head = [7,7,7,7], val = 7",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "head = [1,2,6,3,4,5,6], val = 6",
        "output": "[1,2,3,4,5]"
      },
      {
        "input": "head = [], val = 1",
        "output": "[]"
      },
      {
        "input": "head = [7,7,7,7], val = 7",
        "output": "[]"
      }
    ]
  },
  {
    "id": 196,
    "title": "Count Primes",
    "slug": "count-primes",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math"
    ],
    "statement": "Given an integer n, return the number of prime numbers that are strictly less than n. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 10",
        "output": "4"
      },
      {
        "input": "n = 0",
        "output": "0"
      },
      {
        "input": "n = 1",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "n = 10",
        "output": "4"
      },
      {
        "input": "n = 0",
        "output": "0"
      },
      {
        "input": "n = 1",
        "output": "0"
      }
    ]
  },
  {
    "id": 197,
    "title": "Isomorphic Strings",
    "slug": "isomorphic-strings",
    "difficulty": "Easy",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "Given two strings s and t, determine if they are isomorphic. Two strings s and t are isomorphic if the characters in s can be replaced to get t. All occurrences of a character must be replaced with another character while preserving the order of characters. No two characters may map to the same character, but a character may map to itself. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"egg\", t = \"add\"",
        "output": "true"
      },
      {
        "input": "s = \"foo\", t = \"bar\"",
        "output": "false"
      },
      {
        "input": "s = \"paper\", t = \"title\"",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "s = \"egg\", t = \"add\"",
        "output": "true"
      },
      {
        "input": "s = \"foo\", t = \"bar\"",
        "output": "false"
      },
      {
        "input": "s = \"paper\", t = \"title\"",
        "output": "true"
      }
    ]
  },
  {
    "id": 198,
    "title": "Reverse Linked List",
    "slug": "reverse-linked-list",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given the head of a singly linked list, reverse the list, and return the reversed list. Example 1: Example 2: Example 3: Constraints: Follow up: A linked list can be reversed either iteratively or recursively. Could you implement both?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5]",
        "output": "[5,4,3,2,1]"
      },
      {
        "input": "head = [1,2]",
        "output": "[2,1]"
      },
      {
        "input": "head = []",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "head = [1,2,3,4,5]",
        "output": "[5,4,3,2,1]"
      },
      {
        "input": "head = [1,2]",
        "output": "[2,1]"
      },
      {
        "input": "head = []",
        "output": "[]"
      }
    ]
  },
  {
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
  },
  {
    "id": 200,
    "title": "Implement Trie (Prefix Tree)",
    "slug": "implement-trie-prefix-tree",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "A trie (pronounced as \"try\") or prefix tree is a tree data structure used to efficiently store and retrieve keys in a dataset of strings. There are various applications of this data structure, such as autocomplete and spellchecker. Implement the Trie class: Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 201,
    "title": "Minimum Size Subarray Sum",
    "slug": "minimum-size-subarray-sum",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an array of positive integers nums and a positive integer target, return the minimal length of a subarray whose sum is greater than or equal to target. If there is no such subarray, return 0 instead. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "target = 7, nums = [2,3,1,2,4,3]",
        "output": "2"
      },
      {
        "input": "target = 4, nums = [1,4,4]",
        "output": "1"
      },
      {
        "input": "target = 11, nums = [1,1,1,1,1,1,1,1]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "target = 7, nums = [2,3,1,2,4,3]",
        "output": "2"
      },
      {
        "input": "target = 4, nums = [1,4,4]",
        "output": "1"
      },
      {
        "input": "target = 11, nums = [1,1,1,1,1,1,1,1]",
        "output": "0"
      }
    ]
  },
  {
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
  },
  {
    "id": 203,
    "title": "Design Add and Search Words Data Structure",
    "slug": "design-add-and-search-words-data-structure",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "dfs"
    ],
    "statement": "Design a data structure that supports adding new words and finding if a string matches any previously added string. Implement the WordDictionary class: Example: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 204,
    "title": "Word Search II",
    "slug": "word-search-ii",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "strings"
    ],
    "statement": "Given an m x n board of characters and a list of strings words, return all words on the board. Each word must be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once in a word. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "board = [[\"o\",\"a\",\"a\",\"n\"],[\"e\",\"t\",\"a\",\"e\"],[\"i\",\"h\",\"k\",\"r\"],[\"i\",\"f\",\"l\",\"v\"]], words = [\"oath\",\"pea\",\"eat\",\"rain\"]",
        "output": "[\"eat\",\"oath\"]"
      },
      {
        "input": "board = [[\"a\",\"b\"],[\"c\",\"d\"]], words = [\"abcb\"]",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "board = [[\"o\",\"a\",\"a\",\"n\"],[\"e\",\"t\",\"a\",\"e\"],[\"i\",\"h\",\"k\",\"r\"],[\"i\",\"f\",\"l\",\"v\"]], words = [\"oath\",\"pea\",\"eat\",\"rain\"]",
        "output": "[\"eat\",\"oath\"]"
      },
      {
        "input": "board = [[\"a\",\"b\"],[\"c\",\"d\"]], words = [\"abcb\"]",
        "output": "[]"
      }
    ]
  },
  {
    "id": 205,
    "title": "House Robber II",
    "slug": "house-robber-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. All houses at this place are arranged in a circle. That means the first house is the neighbor of the last one. Meanwhile, adjacent houses have a security system connected, and it will automatically contact the police if two adjacent houses were broken into on the same night. Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [2,3,2]",
        "output": "3"
      },
      {
        "input": "nums = [1,2,3,1]",
        "output": "4"
      },
      {
        "input": "nums = [1,2,3]",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "nums = [2,3,2]",
        "output": "3"
      },
      {
        "input": "nums = [1,2,3,1]",
        "output": "4"
      },
      {
        "input": "nums = [1,2,3]",
        "output": "3"
      }
    ]
  },
  {
    "id": 206,
    "title": "Shortest Palindrome",
    "slug": "shortest-palindrome",
    "difficulty": "Hard",
    "topics": [
      "strings",
      "hash"
    ],
    "statement": "You are given a string s. You can convert s to a palindrome by adding characters in front of it. Return the shortest palindrome you can find by performing this transformation. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"aacecaaa\"",
        "output": "\"aaacecaaa\""
      },
      {
        "input": "s = \"abcd\"",
        "output": "\"dcbabcd\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"aacecaaa\"",
        "output": "\"aaacecaaa\""
      },
      {
        "input": "s = \"abcd\"",
        "output": "\"dcbabcd\""
      }
    ]
  },
  {
    "id": 207,
    "title": "Kth Largest Element in an Array",
    "slug": "kth-largest-element-in-an-array",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums and an integer k, return the kth largest element in the array. Note that it is the kth largest element in the sorted order, not the kth distinct element. Can you solve it without sorting? Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [3,2,1,5,6,4], k = 2",
        "output": "5"
      },
      {
        "input": "nums = [3,2,3,1,2,4,5,5,6], k = 4",
        "output": "4"
      }
    ],
    "testcases": [
      {
        "input": "nums = [3,2,1,5,6,4], k = 2",
        "output": "5"
      },
      {
        "input": "nums = [3,2,3,1,2,4,5,5,6], k = 4",
        "output": "4"
      }
    ]
  },
  {
    "id": 208,
    "title": "Combination Sum III",
    "slug": "combination-sum-iii",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Find all valid combinations of k numbers that sum up to n such that the following conditions are true: Return a list of all possible valid combinations. The list must not contain the same combination twice, and the combinations may be returned in any order. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "k = 3, n = 7",
        "output": "[[1,2,4]]"
      },
      {
        "input": "k = 3, n = 9",
        "output": "[[1,2,6],[1,3,5],[2,3,4]]"
      },
      {
        "input": "k = 4, n = 1",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "k = 3, n = 7",
        "output": "[[1,2,4]]"
      },
      {
        "input": "k = 3, n = 9",
        "output": "[[1,2,6],[1,3,5],[2,3,4]]"
      },
      {
        "input": "k = 4, n = 1",
        "output": "[]"
      }
    ]
  },
  {
    "id": 209,
    "title": "Contains Duplicate",
    "slug": "contains-duplicate",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "true"
      },
      {
        "input": "nums = [1,2,3,4]",
        "output": "false"
      },
      {
        "input": "nums = [1,1,1,3,3,4,3,2,4,2]",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "true"
      },
      {
        "input": "nums = [1,2,3,4]",
        "output": "false"
      },
      {
        "input": "nums = [1,1,1,3,3,4,3,2,4,2]",
        "output": "true"
      }
    ]
  },
  {
    "id": 210,
    "title": "The Skyline Problem",
    "slug": "the-skyline-problem",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "A city's skyline is the outer contour of the silhouette formed by all the buildings in that city when viewed from a distance. Given the locations and heights of all the buildings, return the skyline formed by these buildings collectively. The geometric information of each building is given in the array buildings where buildings[i] = [lefti, righti, heighti]: You may assume all buildings are perfect rectangles grounded on an absolutely flat surface at height 0. The skyline should be represented as a list of \"key points\" sorted by their x-coordinate in the form [[x1,y1],[x2,y2],...]. Each key point is the left endpoint of some horizontal segment in the skyline except the last point in the list, which always has a y-coordinate 0 and is used to mark the skyline's termination where the rightmost building ends. Any ground between the leftmost and rightmost buildings should be part of the skyline's contour. Note: There must be no consecutive horizontal lines of equal height in the output skyline. For instance, [...,[2 3],[4 5],[7 5],[11 5],[12 7],...] is not acceptable; the three lines of height 5 should be merged into one in the final output as such: [...,[2 3],[4 5],[12 7],...] Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "buildings = [[2,9,10],[3,7,15],[5,12,12],[15,20,10],[19,24,8]]",
        "output": "[[2,10],[3,15],[7,12],[12,0],[15,10],[20,8],[24,0]]"
      },
      {
        "input": "buildings = [[0,2,3],[2,5,3]]",
        "output": "[[0,3],[5,0]]"
      }
    ],
    "testcases": [
      {
        "input": "buildings = [[2,9,10],[3,7,15],[5,12,12],[15,20,10],[19,24,8]]",
        "output": "[[2,10],[3,15],[7,12],[12,0],[15,10],[20,8],[24,0]]"
      },
      {
        "input": "buildings = [[0,2,3],[2,5,3]]",
        "output": "[[0,3],[5,0]]"
      }
    ]
  },
  {
    "id": 211,
    "title": "Contains Duplicate II",
    "slug": "contains-duplicate-ii",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an integer array nums and an integer k, return true if there are two distinct indices i and j in the array such that nums[i] == nums[j] and abs(i - j) <= k. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3,1], k = 3",
        "output": "true"
      },
      {
        "input": "nums = [1,0,1,1], k = 1",
        "output": "true"
      },
      {
        "input": "nums = [1,2,3,1,2,3], k = 2",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3,1], k = 3",
        "output": "true"
      },
      {
        "input": "nums = [1,0,1,1], k = 1",
        "output": "true"
      },
      {
        "input": "nums = [1,2,3,1,2,3], k = 2",
        "output": "false"
      }
    ]
  },
  {
    "id": 212,
    "title": "Contains Duplicate III",
    "slug": "contains-duplicate-iii",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "You are given an integer array nums and two integers indexDiff and valueDiff. Find a pair of indices (i, j) such that: Return true if such pair exists or false otherwise. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3,1], indexDiff = 3, valueDiff = 0",
        "output": "true"
      },
      {
        "input": "nums = [1,5,9,1,5,9], indexDiff = 2, valueDiff = 3",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3,1], indexDiff = 3, valueDiff = 0",
        "output": "true"
      },
      {
        "input": "nums = [1,5,9,1,5,9], indexDiff = 2, valueDiff = 3",
        "output": "false"
      }
    ]
  },
  {
    "id": 213,
    "title": "Maximal Square",
    "slug": "maximal-square",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "Given an m x n binary matrix filled with 0's and 1's, find the largest square containing only 1's and return its area. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "matrix = [[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]",
        "output": "4"
      },
      {
        "input": "matrix = [[\"0\",\"1\"],[\"1\",\"0\"]]",
        "output": "1"
      },
      {
        "input": "matrix = [[\"0\"]]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "matrix = [[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]",
        "output": "4"
      },
      {
        "input": "matrix = [[\"0\",\"1\"],[\"1\",\"0\"]]",
        "output": "1"
      },
      {
        "input": "matrix = [[\"0\"]]",
        "output": "0"
      }
    ]
  },
  {
    "id": 214,
    "title": "Count Complete Tree Nodes",
    "slug": "count-complete-tree-nodes",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given the root of a complete binary tree, return the number of the nodes in the tree. According to Wikipedia, every level, except possibly the last, is completely filled in a complete binary tree, and all nodes in the last level are as far left as possible. It can have between 1 and 2h nodes inclusive at the last level h. Design an algorithm that runs in less than O(n) time complexity. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,2,3,4,5,6]",
        "output": "6"
      },
      {
        "input": "root = []",
        "output": "0"
      },
      {
        "input": "root = [1]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,2,3,4,5,6]",
        "output": "6"
      },
      {
        "input": "root = []",
        "output": "0"
      },
      {
        "input": "root = [1]",
        "output": "1"
      }
    ]
  },
  {
    "id": 215,
    "title": "Rectangle Area",
    "slug": "rectangle-area",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "Given the coordinates of two rectilinear rectangles in a 2D plane, return the total area covered by the two rectangles. The first rectangle is defined by its bottom-left corner (ax1, ay1) and its top-right corner (ax2, ay2). The second rectangle is defined by its bottom-left corner (bx1, by1) and its top-right corner (bx2, by2). Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "ax1 = -3, ay1 = 0, ax2 = 3, ay2 = 4, bx1 = 0, by1 = -1, bx2 = 9, by2 = 2",
        "output": "45"
      },
      {
        "input": "ax1 = -2, ay1 = -2, ax2 = 2, ay2 = 2, bx1 = -2, by1 = -2, bx2 = 2, by2 = 2",
        "output": "16"
      }
    ],
    "testcases": [
      {
        "input": "ax1 = -3, ay1 = 0, ax2 = 3, ay2 = 4, bx1 = 0, by1 = -1, bx2 = 9, by2 = 2",
        "output": "45"
      },
      {
        "input": "ax1 = -2, ay1 = -2, ax2 = 2, ay2 = 2, bx1 = -2, by1 = -2, bx2 = 2, by2 = 2",
        "output": "16"
      }
    ]
  },
  {
    "id": 216,
    "title": "Basic Calculator",
    "slug": "basic-calculator",
    "difficulty": "Hard",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Given a string s representing a valid expression, implement a basic calculator to evaluate it, and return the result of the evaluation. Note: You are not allowed to use any built-in function which evaluates strings as mathematical expressions, such as eval(). Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"1 + 1\"",
        "output": "2"
      },
      {
        "input": "s = \" 2-1 + 2 \"",
        "output": "3"
      },
      {
        "input": "s = \"(1+(4+5+2)-3)+(6+8)\"",
        "output": "23"
      }
    ],
    "testcases": [
      {
        "input": "s = \"1 + 1\"",
        "output": "2"
      },
      {
        "input": "s = \" 2-1 + 2 \"",
        "output": "3"
      },
      {
        "input": "s = \"(1+(4+5+2)-3)+(6+8)\"",
        "output": "23"
      }
    ]
  },
  {
    "id": 217,
    "title": "Implement Stack using Queues",
    "slug": "implement-stack-using-queues",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Implement a last-in-first-out (LIFO) stack using only two queues. The implemented stack should support all the functions of a normal stack (push, top, pop, and empty). Implement the MyStack class: Notes: Example 1: Constraints: Follow-up: Can you implement the stack using only one queue?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 218,
    "title": "Invert Binary Tree",
    "slug": "invert-binary-tree",
    "difficulty": "Easy",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "Given the root of a binary tree, invert the tree, and return its root. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [4,2,7,1,3,6,9]",
        "output": "[4,7,2,9,6,3,1]"
      },
      {
        "input": "root = [2,1,3]",
        "output": "[2,3,1]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "root = [4,2,7,1,3,6,9]",
        "output": "[4,7,2,9,6,3,1]"
      },
      {
        "input": "root = [2,1,3]",
        "output": "[2,3,1]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ]
  },
  {
    "id": 219,
    "title": "Basic Calculator II",
    "slug": "basic-calculator-ii",
    "difficulty": "Medium",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Given a string s which represents an expression, evaluate this expression and return its value. The integer division should truncate toward zero. You may assume that the given expression is always valid. All intermediate results will be in the range of [-231, 231 - 1]. Note: You are not allowed to use any built-in function which evaluates strings as mathematical expressions, such as eval(). Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"3+2*2\"",
        "output": "7"
      },
      {
        "input": "s = \" 3/2 \"",
        "output": "1"
      },
      {
        "input": "s = \" 3+5 / 2 \"",
        "output": "5"
      }
    ],
    "testcases": [
      {
        "input": "s = \"3+2*2\"",
        "output": "7"
      },
      {
        "input": "s = \" 3/2 \"",
        "output": "1"
      },
      {
        "input": "s = \" 3+5 / 2 \"",
        "output": "5"
      }
    ]
  },
  {
    "id": 220,
    "title": "Summary Ranges",
    "slug": "summary-ranges",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "You are given a sorted unique integer array nums. A range [a,b] is the set of all integers from a to b (inclusive). Return the smallest sorted list of ranges that cover all the numbers in the array exactly. That is, each element of nums is covered by exactly one of the ranges, and there is no integer x such that x is in one of the ranges but not in nums. Each range [a,b] in the list should be output as: Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [0,1,2,4,5,7]",
        "output": "[\"0->2\",\"4->5\",\"7\"]"
      },
      {
        "input": "nums = [0,2,3,4,6,8,9]",
        "output": "[\"0\",\"2->4\",\"6\",\"8->9\"]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [0,1,2,4,5,7]",
        "output": "[\"0->2\",\"4->5\",\"7\"]"
      },
      {
        "input": "nums = [0,2,3,4,6,8,9]",
        "output": "[\"0\",\"2->4\",\"6\",\"8->9\"]"
      }
    ]
  },
  {
    "id": 221,
    "title": "Majority Element II",
    "slug": "majority-element-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an integer array of size n, find all elements that appear more than ⌊ n/3 ⌋ times. Example 1: Example 2: Example 3: Constraints: Follow up: Could you solve the problem in linear time and in O(1) space?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [3,2,3]",
        "output": "[3]"
      },
      {
        "input": "nums = [1]",
        "output": "[1]"
      },
      {
        "input": "nums = [1,2]",
        "output": "[1,2]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [3,2,3]",
        "output": "[3]"
      },
      {
        "input": "nums = [1]",
        "output": "[1]"
      },
      {
        "input": "nums = [1,2]",
        "output": "[1,2]"
      }
    ]
  },
  {
    "id": 222,
    "title": "Kth Smallest Element in a BST",
    "slug": "kth-smallest-element-in-a-bst",
    "difficulty": "Medium",
    "topics": [
      "dfs"
    ],
    "statement": "Given the root of a binary search tree, and an integer k, return the kth smallest value (1-indexed) of all the values of the nodes in the tree. Example 1: Example 2: Constraints: Follow up: If the BST is modified often (i.e., we can do insert and delete operations) and you need to find the kth smallest frequently, how would you optimize?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [3,1,4,null,2], k = 1",
        "output": "1"
      },
      {
        "input": "root = [5,3,6,2,4,null,null,1], k = 3",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "root = [3,1,4,null,2], k = 1",
        "output": "1"
      },
      {
        "input": "root = [5,3,6,2,4,null,null,1], k = 3",
        "output": "3"
      }
    ]
  },
  {
    "id": 223,
    "title": "Power of Two",
    "slug": "power-of-two",
    "difficulty": "Easy",
    "topics": [
      "math"
    ],
    "statement": "Given an integer n, return true if it is a power of two. Otherwise, return false. An integer n is a power of two, if there exists an integer x such that n == 2x. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 1",
        "output": "true"
      },
      {
        "input": "n = 16",
        "output": "true"
      },
      {
        "input": "n = 3",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "n = 1",
        "output": "true"
      },
      {
        "input": "n = 16",
        "output": "true"
      },
      {
        "input": "n = 3",
        "output": "false"
      }
    ]
  },
  {
    "id": 224,
    "title": "Implement Queue using Stacks",
    "slug": "implement-queue-using-stacks",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Implement a first in first out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (push, peek, pop, and empty). Implement the MyQueue class: Notes: Example 1: Constraints: Follow-up: Can you implement the queue such that each operation is amortized O(1) time complexity? In other words, performing n operations will take overall O(n) time even if one of those operations may take longer.",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 225,
    "title": "Number of Digit One",
    "slug": "number-of-digit-one",
    "difficulty": "Hard",
    "topics": [
      "math",
      "dp"
    ],
    "statement": "Given an integer n, count the total number of digit 1 appearing in all non-negative integers less than or equal to n. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 13",
        "output": "6"
      },
      {
        "input": "n = 0",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "n = 13",
        "output": "6"
      },
      {
        "input": "n = 0",
        "output": "0"
      }
    ]
  },
  {
    "id": 226,
    "title": "Palindrome Linked List",
    "slug": "palindrome-linked-list",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given the head of a singly linked list, return true if it is a palindrome or false otherwise. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [1,2,2,1]",
        "output": "true"
      },
      {
        "input": "head = [1,2]",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "head = [1,2,2,1]",
        "output": "true"
      },
      {
        "input": "head = [1,2]",
        "output": "false"
      }
    ]
  },
  {
    "id": 227,
    "title": "Lowest Common Ancestor of a Binary Search Tree",
    "slug": "lowest-common-ancestor-of-a-binary-search-tree",
    "difficulty": "Medium",
    "topics": [
      "dfs"
    ],
    "statement": "Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes in the BST. According to the definition of LCA on Wikipedia: “The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself).” Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8",
        "output": "6"
      },
      {
        "input": "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4",
        "output": "2"
      },
      {
        "input": "root = [2,1], p = 2, q = 1",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8",
        "output": "6"
      },
      {
        "input": "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4",
        "output": "2"
      },
      {
        "input": "root = [2,1], p = 2, q = 1",
        "output": "2"
      }
    ]
  },
  {
    "id": 228,
    "title": "Lowest Common Ancestor of a Binary Tree",
    "slug": "lowest-common-ancestor-of-a-binary-tree",
    "difficulty": "Medium",
    "topics": [
      "dfs"
    ],
    "statement": "Given a binary tree, find the lowest common ancestor (LCA) of two given nodes in the tree. According to the definition of LCA on Wikipedia: “The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself).” Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1",
        "output": "3"
      },
      {
        "input": "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4",
        "output": "5"
      },
      {
        "input": "root = [1,2], p = 1, q = 2",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1",
        "output": "3"
      },
      {
        "input": "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4",
        "output": "5"
      },
      {
        "input": "root = [1,2], p = 1, q = 2",
        "output": "1"
      }
    ]
  },
  {
    "id": 229,
    "title": "Delete Node in a Linked List",
    "slug": "delete-node-in-a-linked-list",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "There is a singly-linked list head and we want to delete a node node in it. You are given the node to be deleted node. You will not be given access to the first node of head. All the values of the linked list are unique, and it is guaranteed that the given node node is not the last node in the linked list. Delete the given node. Note that by deleting the node, we do not mean removing it from memory. We mean: Custom testing: Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [4,5,1,9], node = 5",
        "output": "[4,1,9]"
      },
      {
        "input": "head = [4,5,1,9], node = 1",
        "output": "[4,5,9]"
      }
    ],
    "testcases": [
      {
        "input": "head = [4,5,1,9], node = 5",
        "output": "[4,1,9]"
      },
      {
        "input": "head = [4,5,1,9], node = 1",
        "output": "[4,5,9]"
      }
    ]
  },
  {
    "id": 230,
    "title": "Product of Array Except Self",
    "slug": "product-of-array-except-self",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i]. The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer. You must write an algorithm that runs in O(n) time and without using the division operation. Example 1: Example 2: Constraints: Follow up: Can you solve the problem in O(1) extra space complexity? (The output array does not count as extra space for space complexity analysis.)",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3,4]",
        "output": "[24,12,8,6]"
      },
      {
        "input": "nums = [-1,1,0,-3,3]",
        "output": "[0,0,9,0,0]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3,4]",
        "output": "[24,12,8,6]"
      },
      {
        "input": "nums = [-1,1,0,-3,3]",
        "output": "[0,0,9,0,0]"
      }
    ]
  },
  {
    "id": 231,
    "title": "Sliding Window Maximum",
    "slug": "sliding-window-maximum",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "You are given an array of integers nums, there is a sliding window of size k which is moving from the very left of the array to the very right. You can only see the k numbers in the window. Each time the sliding window moves right by one position. Return the max sliding window. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,3,-1,-3,5,3,6,7], k = 3",
        "output": "[3,3,5,5,6,7]"
      },
      {
        "input": "nums = [1], k = 1",
        "output": "[1]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,3,-1,-3,5,3,6,7], k = 3",
        "output": "[3,3,5,5,6,7]"
      },
      {
        "input": "nums = [1], k = 1",
        "output": "[1]"
      }
    ]
  },
  {
    "id": 232,
    "title": "Search a 2D Matrix II",
    "slug": "search-a-2d-matrix-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Write an efficient algorithm that searches for a value target in an m x n integer matrix matrix. This matrix has the following properties: Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 5",
        "output": "true"
      },
      {
        "input": "matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 20",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 5",
        "output": "true"
      },
      {
        "input": "matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 20",
        "output": "false"
      }
    ]
  },
  {
    "id": 233,
    "title": "Different Ways to Add Parentheses",
    "slug": "different-ways-to-add-parentheses",
    "difficulty": "Medium",
    "topics": [
      "math",
      "strings",
      "dp"
    ],
    "statement": "Given a string expression of numbers and operators, return all possible results from computing all the different possible ways to group numbers and operators. You may return the answer in any order. The test cases are generated such that the output values fit in a 32-bit integer and the number of different results does not exceed 104. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "expression = \"2-1-1\"",
        "output": "[0,2]"
      },
      {
        "input": "expression = \"2*3-4*5\"",
        "output": "[-34,-14,-10,-10,10]"
      }
    ],
    "testcases": [
      {
        "input": "expression = \"2-1-1\"",
        "output": "[0,2]"
      },
      {
        "input": "expression = \"2*3-4*5\"",
        "output": "[-34,-14,-10,-10,10]"
      }
    ]
  },
  {
    "id": 234,
    "title": "Valid Anagram",
    "slug": "valid-anagram",
    "difficulty": "Easy",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "Given two strings s and t, return true if t is an anagram of s, and false otherwise. Example 1: Example 2: Constraints: Follow up: What if the inputs contain Unicode characters? How would you adapt your solution to such a case?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"anagram\", t = \"nagaram\"",
        "output": "true"
      },
      {
        "input": "s = \"rat\", t = \"car\"",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "s = \"anagram\", t = \"nagaram\"",
        "output": "true"
      },
      {
        "input": "s = \"rat\", t = \"car\"",
        "output": "false"
      }
    ]
  },
  {
    "id": 235,
    "title": "Binary Tree Paths",
    "slug": "binary-tree-paths",
    "difficulty": "Easy",
    "topics": [
      "strings",
      "dfs"
    ],
    "statement": "Given the root of a binary tree, return all root-to-leaf paths in any order. A leaf is a node with no children. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,2,3,null,5]",
        "output": "[\"1->2->5\",\"1->3\"]"
      },
      {
        "input": "root = [1]",
        "output": "[\"1\"]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,2,3,null,5]",
        "output": "[\"1->2->5\",\"1->3\"]"
      },
      {
        "input": "root = [1]",
        "output": "[\"1\"]"
      }
    ]
  },
  {
    "id": 236,
    "title": "Add Digits",
    "slug": "add-digits",
    "difficulty": "Easy",
    "topics": [
      "math"
    ],
    "statement": "Given an integer num, repeatedly add all its digits until the result has only one digit, and return it. Example 1: Example 2: Constraints: Follow up: Could you do it without any loop/recursion in O(1) runtime?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "num = 38",
        "output": "2"
      },
      {
        "input": "num = 0",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "num = 38",
        "output": "2"
      },
      {
        "input": "num = 0",
        "output": "0"
      }
    ]
  },
  {
    "id": 237,
    "title": "Single Number III",
    "slug": "single-number-iii",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums, in which exactly two elements appear only once and all the other elements appear exactly twice. Find the two elements that appear only once. You can return the answer in any order. You must write an algorithm that runs in linear runtime complexity and uses only constant extra space. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,1,3,2,5]",
        "output": "[3,5]"
      },
      {
        "input": "nums = [-1,0]",
        "output": "[-1,0]"
      },
      {
        "input": "nums = [0,1]",
        "output": "[1,0]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,1,3,2,5]",
        "output": "[3,5]"
      },
      {
        "input": "nums = [-1,0]",
        "output": "[-1,0]"
      },
      {
        "input": "nums = [0,1]",
        "output": "[1,0]"
      }
    ]
  },
  {
    "id": 238,
    "title": "Trips and Users",
    "slug": "trips-and-users",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Trips Table: Users The cancellation rate is computed by dividing the number of canceled (by client or driver) requests with unbanned users by the total number of requests with unbanned users on that day. Write a solution to find the cancellation rate of requests with unbanned users (both client and driver must not be banned) each day between \"2013-10-01\" and \"2013-10-03\" with at least one trip. Round Cancellation Rate to two decimal points. Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Trips table:\n+----+-----------+-----------+---------+---------------------+------------+\n| id | client_id | driver_id | city_id | status              | request_at |\n+----+-----------+-----------+---------+---------------------+------------+\n| 1  | 1         | 10        | 1       | completed           | 2013-10-01 |\n| 2  | 2         | 11        | 1       | cancelled_by_driver | 2013-10-01 |\n| 3  | 3         | 12        | 6       | completed           | 2013-10-01 |\n| 4  | 4         | 13        | 6       | cancelled_by_client | 2013-10-01 |\n| 5  | 1         | 10        | 1       | completed           | 2013-10-02 |\n| 6  | 2         | 11        | 6       | completed           | 2013-10-02 |\n| 7  | 3         | 12        | 6       | completed           | 2013-10-02 |\n| 8  | 2         | 12        | 12      | completed           | 2013-10-03 |\n| 9  | 3         | 10        | 12      | completed           | 2013-10-03 |\n| 10 | 4         | 13        | 12      | cancelled_by_driver | 2013-10-03 |\n+----+-----------+-----------+---------+---------------------+------------+\nUsers table:\n+----------+--------+--------+\n| users_id | banned | role   |\n+----------+--------+--------+\n| 1        | No     | client |\n| 2        | Yes    | client |\n| 3        | No     | client |\n| 4        | No     | client |\n| 10       | No     | driver |\n| 11       | No     | driver |\n| 12       | No     | driver |\n| 13       | No     | driver |\n+----------+--------+--------+",
        "output": "+------------+-------------------+\n| Day        | Cancellation Rate |\n+------------+-------------------+\n| 2013-10-01 | 0.33              |\n| 2013-10-02 | 0.00              |\n| 2013-10-03 | 0.50              |\n+------------+-------------------+"
      }
    ],
    "testcases": [
      {
        "input": "Trips table:\n+----+-----------+-----------+---------+---------------------+------------+\n| id | client_id | driver_id | city_id | status              | request_at |\n+----+-----------+-----------+---------+---------------------+------------+\n| 1  | 1         | 10        | 1       | completed           | 2013-10-01 |\n| 2  | 2         | 11        | 1       | cancelled_by_driver | 2013-10-01 |\n| 3  | 3         | 12        | 6       | completed           | 2013-10-01 |\n| 4  | 4         | 13        | 6       | cancelled_by_client | 2013-10-01 |\n| 5  | 1         | 10        | 1       | completed           | 2013-10-02 |\n| 6  | 2         | 11        | 6       | completed           | 2013-10-02 |\n| 7  | 3         | 12        | 6       | completed           | 2013-10-02 |\n| 8  | 2         | 12        | 12      | completed           | 2013-10-03 |\n| 9  | 3         | 10        | 12      | completed           | 2013-10-03 |\n| 10 | 4         | 13        | 12      | cancelled_by_driver | 2013-10-03 |\n+----+-----------+-----------+---------+---------------------+------------+\nUsers table:\n+----------+--------+--------+\n| users_id | banned | role   |\n+----------+--------+--------+\n| 1        | No     | client |\n| 2        | Yes    | client |\n| 3        | No     | client |\n| 4        | No     | client |\n| 10       | No     | driver |\n| 11       | No     | driver |\n| 12       | No     | driver |\n| 13       | No     | driver |\n+----------+--------+--------+",
        "output": "+------------+-------------------+\n| Day        | Cancellation Rate |\n+------------+-------------------+\n| 2013-10-01 | 0.33              |\n| 2013-10-02 | 0.00              |\n| 2013-10-03 | 0.50              |\n+------------+-------------------+"
      }
    ]
  },
  {
    "id": 239,
    "title": "Ugly Number",
    "slug": "ugly-number",
    "difficulty": "Easy",
    "topics": [
      "math"
    ],
    "statement": "An ugly number is a positive integer which does not have a prime factor other than 2, 3, and 5. Given an integer n, return true if n is an ugly number. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 6",
        "output": "true"
      },
      {
        "input": "n = 1",
        "output": "true"
      },
      {
        "input": "n = 14",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "n = 6",
        "output": "true"
      },
      {
        "input": "n = 1",
        "output": "true"
      },
      {
        "input": "n = 14",
        "output": "false"
      }
    ]
  },
  {
    "id": 240,
    "title": "Ugly Number II",
    "slug": "ugly-number-ii",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "math",
      "dp"
    ],
    "statement": "An ugly number is a positive integer whose prime factors are limited to 2, 3, and 5. Given an integer n, return the nth ugly number. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 10",
        "output": "12"
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "n = 10",
        "output": "12"
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ]
  },
  {
    "id": 241,
    "title": "Missing Number",
    "slug": "missing-number",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "hash",
      "math"
    ],
    "statement": "Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array. Example 1: Example 2: Example 3: Constraints: Follow up: Could you implement a solution using only O(1) extra space complexity and O(n) runtime complexity?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [3,0,1]",
        "output": "2"
      },
      {
        "input": "nums = [0,1]",
        "output": "2"
      },
      {
        "input": "nums = [9,6,4,2,3,5,7,0,1]",
        "output": "8"
      }
    ],
    "testcases": [
      {
        "input": "nums = [3,0,1]",
        "output": "2"
      },
      {
        "input": "nums = [0,1]",
        "output": "2"
      },
      {
        "input": "nums = [9,6,4,2,3,5,7,0,1]",
        "output": "8"
      }
    ]
  },
  {
    "id": 242,
    "title": "Integer to English Words",
    "slug": "integer-to-english-words",
    "difficulty": "Hard",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Convert a non-negative integer num to its English words representation. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "num = 123",
        "output": "\"One Hundred Twenty Three\""
      },
      {
        "input": "num = 12345",
        "output": "\"Twelve Thousand Three Hundred Forty Five\""
      },
      {
        "input": "num = 1234567",
        "output": "\"One Million Two Hundred Thirty Four Thousand Five Hundred Sixty Seven\""
      }
    ],
    "testcases": [
      {
        "input": "num = 123",
        "output": "\"One Hundred Twenty Three\""
      },
      {
        "input": "num = 12345",
        "output": "\"Twelve Thousand Three Hundred Forty Five\""
      },
      {
        "input": "num = 1234567",
        "output": "\"One Million Two Hundred Thirty Four Thousand Five Hundred Sixty Seven\""
      }
    ]
  },
  {
    "id": 243,
    "title": "H-Index",
    "slug": "h-index",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an array of integers citations where citations[i] is the number of citations a researcher received for their ith paper, return the researcher's h-index. According to the definition of h-index on Wikipedia: The h-index is defined as the maximum value of h such that the given researcher has published at least h papers that have each been cited at least h times. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "citations = [3,0,6,1,5]",
        "output": "3"
      },
      {
        "input": "citations = [1,3,1]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "citations = [3,0,6,1,5]",
        "output": "3"
      },
      {
        "input": "citations = [1,3,1]",
        "output": "1"
      }
    ]
  },
  {
    "id": 244,
    "title": "H-Index II",
    "slug": "h-index-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an array of integers citations where citations[i] is the number of citations a researcher received for their ith paper and citations is sorted in non-descending order, return the researcher's h-index. According to the definition of h-index on Wikipedia: The h-index is defined as the maximum value of h such that the given researcher has published at least h papers that have each been cited at least h times. You must write an algorithm that runs in logarithmic time. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "citations = [0,1,3,5,6]",
        "output": "3"
      },
      {
        "input": "citations = [1,2,100]",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "citations = [0,1,3,5,6]",
        "output": "3"
      },
      {
        "input": "citations = [1,2,100]",
        "output": "2"
      }
    ]
  },
  {
    "id": 245,
    "title": "First Bad Version",
    "slug": "first-bad-version",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "You are a product manager and currently leading a team to develop a new product. Unfortunately, the latest version of your product fails the quality check. Since each version is developed based on the previous version, all the versions after a bad version are also bad. Suppose you have n versions [1, 2, ..., n] and you want to find out the first bad one, which causes all the following ones to be bad. You are given an API bool isBadVersion(version) which returns whether version is bad. Implement a function to find the first bad version. You should minimize the number of calls to the API. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 5, bad = 4",
        "output": "4"
      },
      {
        "input": "n = 1, bad = 1",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "n = 5, bad = 4",
        "output": "4"
      },
      {
        "input": "n = 1, bad = 1",
        "output": "1"
      }
    ]
  },
  {
    "id": 246,
    "title": "Perfect Squares",
    "slug": "perfect-squares",
    "difficulty": "Medium",
    "topics": [
      "math",
      "dp",
      "bfs"
    ],
    "statement": "Given an integer n, return the least number of perfect square numbers that sum to n. A perfect square is an integer that is the square of an integer; in other words, it is the product of some integer with itself. For example, 1, 4, 9, and 16 are perfect squares while 3 and 11 are not. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 12",
        "output": "3"
      },
      {
        "input": "n = 13",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "n = 12",
        "output": "3"
      },
      {
        "input": "n = 13",
        "output": "2"
      }
    ]
  },
  {
    "id": 247,
    "title": "Expression Add Operators",
    "slug": "expression-add-operators",
    "difficulty": "Hard",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Given a string num that contains only digits and an integer target, return all possibilities to insert the binary operators '+', '-', and/or '*' between the digits of num so that the resultant expression evaluates to the target value. Note that operands in the returned expressions should not contain leading zeros. Note that a number can contain multiple digits. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "num = \"123\", target = 6",
        "output": "[\"1*2*3\",\"1+2+3\"]"
      },
      {
        "input": "num = \"232\", target = 8",
        "output": "[\"2*3+2\",\"2+3*2\"]"
      },
      {
        "input": "num = \"3456237490\", target = 9191",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "num = \"123\", target = 6",
        "output": "[\"1*2*3\",\"1+2+3\"]"
      },
      {
        "input": "num = \"232\", target = 8",
        "output": "[\"2*3+2\",\"2+3*2\"]"
      },
      {
        "input": "num = \"3456237490\", target = 9191",
        "output": "[]"
      }
    ]
  },
  {
    "id": 248,
    "title": "Move Zeroes",
    "slug": "move-zeroes",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements. Note that you must do this in-place without making a copy of the array. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [0,1,0,3,12]",
        "output": "[1,3,12,0,0]"
      },
      {
        "input": "nums = [0]",
        "output": "[0]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [0,1,0,3,12]",
        "output": "[1,3,12,0,0]"
      },
      {
        "input": "nums = [0]",
        "output": "[0]"
      }
    ]
  },
  {
    "id": 249,
    "title": "Peeking Iterator",
    "slug": "peeking-iterator",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Design an iterator that supports the peek operation on an existing iterator in addition to the hasNext and the next operations. Implement the PeekingIterator class: Note: Each language may have a different implementation of the constructor and Iterator, but they all support the int next() and boolean hasNext() functions. Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 250,
    "title": "Find the Duplicate Number",
    "slug": "find-the-duplicate-number",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an array of integers nums containing n + 1 integers where each integer is in the range [1, n] inclusive. There is only one repeated number in nums, return this repeated number. You must solve the problem without modifying the array nums and using only constant extra space. Example 1: Example 2: Example 3: Constraints: Follow up:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,3,4,2,2]",
        "output": "2"
      },
      {
        "input": "nums = [3,1,3,4,2]",
        "output": "3"
      },
      {
        "input": "nums = [3,3,3,3,3]",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,3,4,2,2]",
        "output": "2"
      },
      {
        "input": "nums = [3,1,3,4,2]",
        "output": "3"
      },
      {
        "input": "nums = [3,3,3,3,3]",
        "output": "3"
      }
    ]
  },
  {
    "id": 251,
    "title": "Game of Life",
    "slug": "game-of-life",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "According to Wikipedia's article: \"The Game of Life, also known simply as Life, is a cellular automaton devised by the British mathematician John Horton Conway in 1970.\" The board is made up of an m x n grid of cells, where each cell has an initial state: live (represented by a 1) or dead (represented by a 0). Each cell interacts with its eight neighbors (horizontal, vertical, diagonal) using the following four rules (taken from the above Wikipedia article): The next state of the board is determined by applying the above rules simultaneously to every cell in the current state of the m x n grid board. In this process, births and deaths occur simultaneously. Given the current state of the board, update the board to reflect its next state. Note that you do not need to return anything. Example 1: Example 2: Constraints: Follow up:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "board = [[0,1,0],[0,0,1],[1,1,1],[0,0,0]]",
        "output": "[[0,0,0],[1,0,1],[0,1,1],[0,1,0]]"
      },
      {
        "input": "board = [[1,1],[1,0]]",
        "output": "[[1,1],[1,1]]"
      }
    ],
    "testcases": [
      {
        "input": "board = [[0,1,0],[0,0,1],[1,1,1],[0,0,0]]",
        "output": "[[0,0,0],[1,0,1],[0,1,1],[0,1,0]]"
      },
      {
        "input": "board = [[1,1],[1,0]]",
        "output": "[[1,1],[1,1]]"
      }
    ]
  },
  {
    "id": 252,
    "title": "Word Pattern",
    "slug": "word-pattern",
    "difficulty": "Easy",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "Given a pattern and a string s, find if s follows the same pattern. Here follow means a full match, such that there is a bijection between a letter in pattern and a non-empty word in s. Specifically: Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "pattern = \"abba\", s = \"dog cat cat dog\"",
        "output": "true"
      },
      {
        "input": "pattern = \"abba\", s = \"dog cat cat fish\"",
        "output": "false"
      },
      {
        "input": "pattern = \"aaaa\", s = \"dog cat cat dog\"",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "pattern = \"abba\", s = \"dog cat cat dog\"",
        "output": "true"
      },
      {
        "input": "pattern = \"abba\", s = \"dog cat cat fish\"",
        "output": "false"
      },
      {
        "input": "pattern = \"aaaa\", s = \"dog cat cat dog\"",
        "output": "false"
      }
    ]
  },
  {
    "id": 253,
    "title": "Nim Game",
    "slug": "nim-game",
    "difficulty": "Easy",
    "topics": [
      "math"
    ],
    "statement": "You are playing the following Nim Game with your friend: Given n, the number of stones in the heap, return true if you can win the game assuming both you and your friend play optimally, otherwise return false. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 4",
        "output": "false"
      },
      {
        "input": "n = 1",
        "output": "true"
      },
      {
        "input": "n = 2",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "n = 4",
        "output": "false"
      },
      {
        "input": "n = 1",
        "output": "true"
      },
      {
        "input": "n = 2",
        "output": "true"
      }
    ]
  },
  {
    "id": 254,
    "title": "Find Median from Data Stream",
    "slug": "find-median-from-data-stream",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "The median is the middle value in an ordered integer list. If the size of the list is even, there is no middle value, and the median is the mean of the two middle values. Implement the MedianFinder class: Example 1: Constraints: Follow up:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 255,
    "title": "Serialize and Deserialize Binary Tree",
    "slug": "serialize-and-deserialize-binary-tree",
    "difficulty": "Hard",
    "topics": [
      "strings",
      "dfs",
      "bfs"
    ],
    "statement": "Serialization is the process of converting a data structure or object into a sequence of bits so that it can be stored in a file or memory buffer, or transmitted across a network connection link to be reconstructed later in the same or another computer environment. Design an algorithm to serialize and deserialize a binary tree. There is no restriction on how your serialization/deserialization algorithm should work. You just need to ensure that a binary tree can be serialized to a string and this string can be deserialized to the original tree structure. Clarification: The input/output format is the same as how LeetCode serializes a binary tree. You do not necessarily need to follow this format, so please be creative and come up with different approaches yourself. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,2,3,null,null,4,5]",
        "output": "[1,2,3,null,null,4,5]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,2,3,null,null,4,5]",
        "output": "[1,2,3,null,null,4,5]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ]
  },
  {
    "id": 256,
    "title": "Bulls and Cows",
    "slug": "bulls-and-cows",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "You are playing the Bulls and Cows game with your friend. You write down a secret number and ask your friend to guess what the number is. When your friend makes a guess, you provide a hint with the following info: Given the secret number secret and your friend's guess guess, return the hint for your friend's guess. The hint should be formatted as \"xAyB\", where x is the number of bulls and y is the number of cows. Note that both secret and guess may contain duplicate digits. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "secret = \"1807\", guess = \"7810\"",
        "output": "\"1A3B\""
      },
      {
        "input": "secret = \"1123\", guess = \"0111\"",
        "output": "\"1A1B\""
      }
    ],
    "testcases": [
      {
        "input": "secret = \"1807\", guess = \"7810\"",
        "output": "\"1A3B\""
      },
      {
        "input": "secret = \"1123\", guess = \"0111\"",
        "output": "\"1A1B\""
      }
    ]
  },
  {
    "id": 257,
    "title": "Longest Increasing Subsequence",
    "slug": "longest-increasing-subsequence",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "Given an integer array nums, return the length of the longest strictly increasing subsequence. Example 1: Example 2: Example 3: Constraints: Follow up: Can you come up with an algorithm that runs in O(n log(n)) time complexity?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [10,9,2,5,3,7,101,18]",
        "output": "4"
      },
      {
        "input": "nums = [0,1,0,3,2,3]",
        "output": "4"
      },
      {
        "input": "nums = [7,7,7,7,7,7,7]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "nums = [10,9,2,5,3,7,101,18]",
        "output": "4"
      },
      {
        "input": "nums = [0,1,0,3,2,3]",
        "output": "4"
      },
      {
        "input": "nums = [7,7,7,7,7,7,7]",
        "output": "1"
      }
    ]
  },
  {
    "id": 258,
    "title": "Remove Invalid Parentheses",
    "slug": "remove-invalid-parentheses",
    "difficulty": "Hard",
    "topics": [
      "strings",
      "bfs"
    ],
    "statement": "Given a string s that contains parentheses and letters, remove the minimum number of invalid parentheses to make the input string valid. Return a list of unique strings that are valid with the minimum number of removals. You may return the answer in any order. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"()())()\"",
        "output": "[\"(())()\",\"()()()\"]"
      },
      {
        "input": "s = \"(a)())()\"",
        "output": "[\"(a())()\",\"(a)()()\"]"
      },
      {
        "input": "s = \")(\"",
        "output": "[\"\"]"
      }
    ],
    "testcases": [
      {
        "input": "s = \"()())()\"",
        "output": "[\"(())()\",\"()()()\"]"
      },
      {
        "input": "s = \"(a)())()\"",
        "output": "[\"(a())()\",\"(a)()()\"]"
      },
      {
        "input": "s = \")(\"",
        "output": "[\"\"]"
      }
    ]
  },
  {
    "id": 259,
    "title": "Range Sum Query - Immutable",
    "slug": "range-sum-query-immutable",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums, handle multiple queries of the following type: Implement the NumArray class: Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 260,
    "title": "Range Sum Query 2D - Immutable",
    "slug": "range-sum-query-2d-immutable",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given a 2D matrix matrix, handle multiple queries of the following type: Implement the NumMatrix class: You must design an algorithm where sumRegion works on O(1) time complexity. Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 261,
    "title": "Additive Number",
    "slug": "additive-number",
    "difficulty": "Medium",
    "topics": [
      "strings"
    ],
    "statement": "An additive number is a string whose digits can form an additive sequence. A valid additive sequence should contain at least three numbers. Except for the first two numbers, each subsequent number in the sequence must be the sum of the preceding two. Given a string containing only digits, return true if it is an additive number or false otherwise. Note: Numbers in the additive sequence cannot have leading zeros, so sequence 1, 2, 03 or 1, 02, 3 is invalid. Example 1: Example 2: Constraints: Follow up: How would you handle overflow for very large input integers?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "\"112358\"",
        "output": "true"
      },
      {
        "input": "\"199100199\"",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "\"112358\"",
        "output": "true"
      },
      {
        "input": "\"199100199\"",
        "output": "true"
      }
    ]
  },
  {
    "id": 262,
    "title": "Range Sum Query - Mutable",
    "slug": "range-sum-query-mutable",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums, handle multiple queries of the following types: Implement the NumArray class: Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 263,
    "title": "Best Time to Buy and Sell Stock with Cooldown",
    "slug": "best-time-to-buy-and-sell-stock-with-cooldown",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "You are given an array prices where prices[i] is the price of a given stock on the ith day. Find the maximum profit you can achieve. You may complete as many transactions as you like (i.e., buy one and sell one share of the stock multiple times) with the following restrictions: Note: You may not engage in multiple transactions simultaneously (i.e., you must sell the stock before you buy again). Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "prices = [1,2,3,0,2]",
        "output": "3"
      },
      {
        "input": "prices = [1]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "prices = [1,2,3,0,2]",
        "output": "3"
      },
      {
        "input": "prices = [1]",
        "output": "0"
      }
    ]
  },
  {
    "id": 264,
    "title": "Minimum Height Trees",
    "slug": "minimum-height-trees",
    "difficulty": "Medium",
    "topics": [
      "dfs",
      "bfs",
      "graphs"
    ],
    "statement": "A tree is an undirected graph in which any two vertices are connected by exactly one path. In other words, any connected graph without simple cycles is a tree. Given a tree of n nodes labelled from 0 to n - 1, and an array of n - 1 edges where edges[i] = [ai, bi] indicates that there is an undirected edge between the two nodes ai and bi in the tree, you can choose any node of the tree as the root. When you select a node x as the root, the result tree has height h. Among all possible rooted trees, those with minimum height (i.e. min(h)) are called minimum height trees (MHTs). Return a list of all MHTs' root labels. You can return the answer in any order. The height of a rooted tree is the number of edges on the longest downward path between the root and a leaf. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 4, edges = [[1,0],[1,2],[1,3]]",
        "output": "[1]"
      },
      {
        "input": "n = 6, edges = [[3,0],[3,1],[3,2],[3,4],[5,4]]",
        "output": "[3,4]"
      }
    ],
    "testcases": [
      {
        "input": "n = 4, edges = [[1,0],[1,2],[1,3]]",
        "output": "[1]"
      },
      {
        "input": "n = 6, edges = [[3,0],[3,1],[3,2],[3,4],[5,4]]",
        "output": "[3,4]"
      }
    ]
  },
  {
    "id": 265,
    "title": "Burst Balloons",
    "slug": "burst-balloons",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "You are given n balloons, indexed from 0 to n - 1. Each balloon is painted with a number on it represented by an array nums. You are asked to burst all the balloons. If you burst the ith balloon, you will get nums[i - 1] * nums[i] * nums[i + 1] coins. If i - 1 or i + 1 goes out of bounds of the array, then treat it as if there is a balloon with a 1 painted on it. Return the maximum coins you can collect by bursting the balloons wisely. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [3,1,5,8]",
        "output": "167"
      },
      {
        "input": "nums = [1,5]",
        "output": "10"
      }
    ],
    "testcases": [
      {
        "input": "nums = [3,1,5,8]",
        "output": "167"
      },
      {
        "input": "nums = [1,5]",
        "output": "10"
      }
    ]
  },
  {
    "id": 266,
    "title": "Super Ugly Number",
    "slug": "super-ugly-number",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math",
      "dp"
    ],
    "statement": "A super ugly number is a positive integer whose prime factors are in the array primes. Given an integer n and an array of integers primes, return the nth super ugly number. The nth super ugly number is guaranteed to fit in a 32-bit signed integer. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 12, primes = [2,7,13,19]",
        "output": "32"
      },
      {
        "input": "n = 1, primes = [2,3,5]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "n = 12, primes = [2,7,13,19]",
        "output": "32"
      },
      {
        "input": "n = 1, primes = [2,3,5]",
        "output": "1"
      }
    ]
  },
  {
    "id": 267,
    "title": "Count of Smaller Numbers After Self",
    "slug": "count-of-smaller-numbers-after-self",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums, return an integer array counts where counts[i] is the number of smaller elements to the right of nums[i]. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [5,2,6,1]",
        "output": "[2,1,1,0]"
      },
      {
        "input": "nums = [-1]",
        "output": "[0]"
      },
      {
        "input": "nums = [-1,-1]",
        "output": "[0,0]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [5,2,6,1]",
        "output": "[2,1,1,0]"
      },
      {
        "input": "nums = [-1]",
        "output": "[0]"
      },
      {
        "input": "nums = [-1,-1]",
        "output": "[0,0]"
      }
    ]
  },
  {
    "id": 268,
    "title": "Remove Duplicate Letters",
    "slug": "remove-duplicate-letters",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "greedy"
    ],
    "statement": "Given a string s, remove duplicate letters so that every letter appears once and only once. You must make sure your result is the smallest in lexicographical order among all possible results. Example 1: Example 2: Constraints: Note: This question is the same as 1081: https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"bcabc\"",
        "output": "\"abc\""
      },
      {
        "input": "s = \"cbacdcbc\"",
        "output": "\"acdb\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"bcabc\"",
        "output": "\"abc\""
      },
      {
        "input": "s = \"cbacdcbc\"",
        "output": "\"acdb\""
      }
    ]
  },
  {
    "id": 269,
    "title": "Maximum Product of Word Lengths",
    "slug": "maximum-product-of-word-lengths",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "strings"
    ],
    "statement": "Given a string array words, return the maximum value of length(word[i]) * length(word[j]) where the two words do not share common letters. If no such two words exist, return 0. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "words = [\"abcw\",\"baz\",\"foo\",\"bar\",\"xtfn\",\"abcdef\"]",
        "output": "16"
      },
      {
        "input": "words = [\"a\",\"ab\",\"abc\",\"d\",\"cd\",\"bcd\",\"abcd\"]",
        "output": "4"
      },
      {
        "input": "words = [\"a\",\"aa\",\"aaa\",\"aaaa\"]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "words = [\"abcw\",\"baz\",\"foo\",\"bar\",\"xtfn\",\"abcdef\"]",
        "output": "16"
      },
      {
        "input": "words = [\"a\",\"ab\",\"abc\",\"d\",\"cd\",\"bcd\",\"abcd\"]",
        "output": "4"
      },
      {
        "input": "words = [\"a\",\"aa\",\"aaa\",\"aaaa\"]",
        "output": "0"
      }
    ]
  },
  {
    "id": 270,
    "title": "Bulb Switcher",
    "slug": "bulb-switcher",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "There are n bulbs that are initially off. You first turn on all the bulbs, then you turn off every second bulb. On the third round, you toggle every third bulb (turning on if it's off or turning off if it's on). For the ith round, you toggle every i bulb. For the nth round, you only toggle the last bulb. Return the number of bulbs that are on after n rounds. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 3",
        "output": "1"
      },
      {
        "input": "n = 0",
        "output": "0"
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "n = 3",
        "output": "1"
      },
      {
        "input": "n = 0",
        "output": "0"
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ]
  },
  {
    "id": 271,
    "title": "Create Maximum Number",
    "slug": "create-maximum-number",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "You are given two integer arrays nums1 and nums2 of lengths m and n respectively. nums1 and nums2 represent the digits of two numbers. You are also given an integer k. Create the maximum number of length k <= m + n from digits of the two numbers. The relative order of the digits from the same array must be preserved. Return an array of the k digits representing the answer. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums1 = [3,4,6,5], nums2 = [9,1,2,5,8,3], k = 5",
        "output": "[9,8,6,5,3]"
      },
      {
        "input": "nums1 = [6,7], nums2 = [6,0,4], k = 5",
        "output": "[6,7,6,0,4]"
      },
      {
        "input": "nums1 = [3,9], nums2 = [8,9], k = 3",
        "output": "[9,8,9]"
      }
    ],
    "testcases": [
      {
        "input": "nums1 = [3,4,6,5], nums2 = [9,1,2,5,8,3], k = 5",
        "output": "[9,8,6,5,3]"
      },
      {
        "input": "nums1 = [6,7], nums2 = [6,0,4], k = 5",
        "output": "[6,7,6,0,4]"
      },
      {
        "input": "nums1 = [3,9], nums2 = [8,9], k = 3",
        "output": "[9,8,9]"
      }
    ]
  },
  {
    "id": 272,
    "title": "Coin Change",
    "slug": "coin-change",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp",
      "bfs"
    ],
    "statement": "You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1. You may assume that you have an infinite number of each kind of coin. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "coins = [1,2,5], amount = 11",
        "output": "3"
      },
      {
        "input": "coins = [2], amount = 3",
        "output": "-1"
      },
      {
        "input": "coins = [1], amount = 0",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "coins = [1,2,5], amount = 11",
        "output": "3"
      },
      {
        "input": "coins = [2], amount = 3",
        "output": "-1"
      },
      {
        "input": "coins = [1], amount = 0",
        "output": "0"
      }
    ]
  },
  {
    "id": 273,
    "title": "Wiggle Sort II",
    "slug": "wiggle-sort-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "Given an integer array nums, reorder it such that nums[0] < nums[1] > nums[2] < nums[3].... You may assume the input array always has a valid answer. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,5,1,1,6,4]",
        "output": "[1,6,1,5,1,4]"
      },
      {
        "input": "nums = [1,3,2,2,3,1]",
        "output": "[2,3,1,3,1,2]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,5,1,1,6,4]",
        "output": "[1,6,1,5,1,4]"
      },
      {
        "input": "nums = [1,3,2,2,3,1]",
        "output": "[2,3,1,3,1,2]"
      }
    ]
  },
  {
    "id": 274,
    "title": "Power of Three",
    "slug": "power-of-three",
    "difficulty": "Easy",
    "topics": [
      "math"
    ],
    "statement": "Given an integer n, return true if it is a power of three. Otherwise, return false. An integer n is a power of three, if there exists an integer x such that n == 3x. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 27",
        "output": "true"
      },
      {
        "input": "n = 0",
        "output": "false"
      },
      {
        "input": "n = -1",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "n = 27",
        "output": "true"
      },
      {
        "input": "n = 0",
        "output": "false"
      },
      {
        "input": "n = -1",
        "output": "false"
      }
    ]
  },
  {
    "id": 275,
    "title": "Count of Range Sum",
    "slug": "count-of-range-sum",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums and two integers lower and upper, return the number of range sums that lie in [lower, upper] inclusive. Range sum S(i, j) is defined as the sum of the elements in nums between indices i and j inclusive, where i <= j. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [-2,5,-1], lower = -2, upper = 2",
        "output": "3"
      },
      {
        "input": "nums = [0], lower = 0, upper = 0",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "nums = [-2,5,-1], lower = -2, upper = 2",
        "output": "3"
      },
      {
        "input": "nums = [0], lower = 0, upper = 0",
        "output": "1"
      }
    ]
  },
  {
    "id": 276,
    "title": "Odd Even Linked List",
    "slug": "odd-even-linked-list",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given the head of a singly linked list, group all the nodes with odd indices together followed by the nodes with even indices, and return the reordered list. The first node is considered odd, and the second node is even, and so on. Note that the relative order inside both the even and odd groups should remain as it was in the input. You must solve the problem in O(1) extra space complexity and O(n) time complexity. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5]",
        "output": "[1,3,5,2,4]"
      },
      {
        "input": "head = [2,1,3,5,6,4,7]",
        "output": "[2,3,6,7,1,5,4]"
      }
    ],
    "testcases": [
      {
        "input": "head = [1,2,3,4,5]",
        "output": "[1,3,5,2,4]"
      },
      {
        "input": "head = [2,1,3,5,6,4,7]",
        "output": "[2,3,6,7,1,5,4]"
      }
    ]
  },
  {
    "id": 277,
    "title": "Longest Increasing Path in a Matrix",
    "slug": "longest-increasing-path-in-a-matrix",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "dp",
      "dfs",
      "bfs",
      "graphs"
    ],
    "statement": "Given an m x n integers matrix, return the length of the longest increasing path in matrix. From each cell, you can either move in four directions: left, right, up, or down. You may not move diagonally or move outside the boundary (i.e., wrap-around is not allowed). Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "matrix = [[9,9,4],[6,6,8],[2,1,1]]",
        "output": "4"
      },
      {
        "input": "matrix = [[3,4,5],[3,2,6],[2,2,1]]",
        "output": "4"
      },
      {
        "input": "matrix = [[1]]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "matrix = [[9,9,4],[6,6,8],[2,1,1]]",
        "output": "4"
      },
      {
        "input": "matrix = [[3,4,5],[3,2,6],[2,2,1]]",
        "output": "4"
      },
      {
        "input": "matrix = [[1]]",
        "output": "1"
      }
    ]
  },
  {
    "id": 278,
    "title": "Patching Array",
    "slug": "patching-array",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "Given a sorted integer array nums and an integer n, add/patch elements to the array such that any number in the range [1, n] inclusive can be formed by the sum of some elements in the array. Return the minimum number of patches required. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,3], n = 6",
        "output": "1"
      },
      {
        "input": "nums = [1,5,10], n = 20",
        "output": "2"
      },
      {
        "input": "nums = [1,2,2], n = 5",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,3], n = 6",
        "output": "1"
      },
      {
        "input": "nums = [1,5,10], n = 20",
        "output": "2"
      },
      {
        "input": "nums = [1,2,2], n = 5",
        "output": "0"
      }
    ]
  },
  {
    "id": 279,
    "title": "Verify Preorder Serialization of a Binary Tree",
    "slug": "verify-preorder-serialization-of-a-binary-tree",
    "difficulty": "Medium",
    "topics": [
      "strings"
    ],
    "statement": "One way to serialize a binary tree is to use preorder traversal. When we encounter a non-null node, we record the node's value. If it is a null node, we record using a sentinel value such as '#'. For example, the above binary tree can be serialized to the string \"9,3,4,#,#,1,#,#,2,#,6,#,#\", where '#' represents a null node. Given a string of comma-separated values preorder, return true if it is a correct preorder traversal serialization of a binary tree. It is guaranteed that each comma-separated value in the string must be either an integer or a character '#' representing null pointer. You may assume that the input format is always valid. Note: You are not allowed to reconstruct the tree. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "preorder = \"9,3,4,#,#,1,#,#,2,#,6,#,#\"",
        "output": "true"
      },
      {
        "input": "preorder = \"1,#\"",
        "output": "false"
      },
      {
        "input": "preorder = \"9,#,#,1\"",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "preorder = \"9,3,4,#,#,1,#,#,2,#,6,#,#\"",
        "output": "true"
      },
      {
        "input": "preorder = \"1,#\"",
        "output": "false"
      },
      {
        "input": "preorder = \"9,#,#,1\"",
        "output": "false"
      }
    ]
  },
  {
    "id": 280,
    "title": "Reconstruct Itinerary",
    "slug": "reconstruct-itinerary",
    "difficulty": "Hard",
    "topics": [
      "dfs",
      "graphs"
    ],
    "statement": "You are given a list of airline tickets where tickets[i] = [fromi, toi] represent the departure and the arrival airports of one flight. Reconstruct the itinerary in order and return it. All of the tickets belong to a man who departs from \"JFK\", thus, the itinerary must begin with \"JFK\". If there are multiple valid itineraries, you should return the itinerary that has the smallest lexical order when read as a single string. You may assume all tickets form at least one valid itinerary. You must use all the tickets once and only once. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "tickets = [[\"MUC\",\"LHR\"],[\"JFK\",\"MUC\"],[\"SFO\",\"SJC\"],[\"LHR\",\"SFO\"]]",
        "output": "[\"JFK\",\"MUC\",\"LHR\",\"SFO\",\"SJC\"]"
      },
      {
        "input": "tickets = [[\"JFK\",\"SFO\"],[\"JFK\",\"ATL\"],[\"SFO\",\"ATL\"],[\"ATL\",\"JFK\"],[\"ATL\",\"SFO\"]]",
        "output": "[\"JFK\",\"ATL\",\"JFK\",\"SFO\",\"ATL\",\"SFO\"]"
      }
    ],
    "testcases": [
      {
        "input": "tickets = [[\"MUC\",\"LHR\"],[\"JFK\",\"MUC\"],[\"SFO\",\"SJC\"],[\"LHR\",\"SFO\"]]",
        "output": "[\"JFK\",\"MUC\",\"LHR\",\"SFO\",\"SJC\"]"
      },
      {
        "input": "tickets = [[\"JFK\",\"SFO\"],[\"JFK\",\"ATL\"],[\"SFO\",\"ATL\"],[\"ATL\",\"JFK\"],[\"ATL\",\"SFO\"]]",
        "output": "[\"JFK\",\"ATL\",\"JFK\",\"SFO\",\"ATL\",\"SFO\"]"
      }
    ]
  },
  {
    "id": 281,
    "title": "Increasing Triplet Subsequence",
    "slug": "increasing-triplet-subsequence",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "Given an integer array nums, return true if there exists a triple of indices (i, j, k) such that i < j < k and nums[i] < nums[j] < nums[k]. If no such indices exists, return false. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3,4,5]",
        "output": "true"
      },
      {
        "input": "nums = [5,4,3,2,1]",
        "output": "false"
      },
      {
        "input": "nums = [2,1,5,0,4,6]",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3,4,5]",
        "output": "true"
      },
      {
        "input": "nums = [5,4,3,2,1]",
        "output": "false"
      },
      {
        "input": "nums = [2,1,5,0,4,6]",
        "output": "true"
      }
    ]
  },
  {
    "id": 282,
    "title": "Self Crossing",
    "slug": "self-crossing",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "math"
    ],
    "statement": "You are given an array of integers distance. You start at the point (0, 0) on an X-Y plane, and you move distance[0] meters to the north, then distance[1] meters to the west, distance[2] meters to the south, distance[3] meters to the east, and so on. In other words, after each move, your direction changes counter-clockwise. Return true if your path crosses itself or false if it does not. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "distance = [2,1,1,2]",
        "output": "true"
      },
      {
        "input": "distance = [1,2,3,4]",
        "output": "false"
      },
      {
        "input": "distance = [1,1,1,2,1]",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "distance = [2,1,1,2]",
        "output": "true"
      },
      {
        "input": "distance = [1,2,3,4]",
        "output": "false"
      },
      {
        "input": "distance = [1,1,1,2,1]",
        "output": "true"
      }
    ]
  },
  {
    "id": 283,
    "title": "Palindrome Pairs",
    "slug": "palindrome-pairs",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "hash",
      "strings"
    ],
    "statement": "You are given a 0-indexed array of unique strings words. A palindrome pair is a pair of integers (i, j) such that: Return an array of all the palindrome pairs of words. You must write an algorithm with O(sum of words[i].length) runtime complexity. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "words = [\"abcd\",\"dcba\",\"lls\",\"s\",\"sssll\"]",
        "output": "[[0,1],[1,0],[3,2],[2,4]]"
      },
      {
        "input": "words = [\"bat\",\"tab\",\"cat\"]",
        "output": "[[0,1],[1,0]]"
      },
      {
        "input": "words = [\"a\",\"\"]",
        "output": "[[0,1],[1,0]]"
      }
    ],
    "testcases": [
      {
        "input": "words = [\"abcd\",\"dcba\",\"lls\",\"s\",\"sssll\"]",
        "output": "[[0,1],[1,0],[3,2],[2,4]]"
      },
      {
        "input": "words = [\"bat\",\"tab\",\"cat\"]",
        "output": "[[0,1],[1,0]]"
      },
      {
        "input": "words = [\"a\",\"\"]",
        "output": "[[0,1],[1,0]]"
      }
    ]
  },
  {
    "id": 284,
    "title": "House Robber III",
    "slug": "house-robber-iii",
    "difficulty": "Medium",
    "topics": [
      "dp",
      "dfs"
    ],
    "statement": "The thief has found himself a new place for his thievery again. There is only one entrance to this area, called root. Besides the root, each house has one and only one parent house. After a tour, the smart thief realized that all houses in this place form a binary tree. It will automatically contact the police if two directly-linked houses were broken into on the same night. Given the root of the binary tree, return the maximum amount of money the thief can rob without alerting the police. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [3,2,3,null,3,null,1]",
        "output": "7"
      },
      {
        "input": "root = [3,4,5,1,3,null,1]",
        "output": "9"
      }
    ],
    "testcases": [
      {
        "input": "root = [3,2,3,null,3,null,1]",
        "output": "7"
      },
      {
        "input": "root = [3,4,5,1,3,null,1]",
        "output": "9"
      }
    ]
  },
  {
    "id": 285,
    "title": "Counting Bits",
    "slug": "counting-bits",
    "difficulty": "Easy",
    "topics": [
      "dp"
    ],
    "statement": "Given an integer n, return an array ans of length n + 1 such that for each i (0 <= i <= n), ans[i] is the number of 1's in the binary representation of i. Example 1: Example 2: Constraints: Follow up:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 2",
        "output": "[0,1,1]"
      },
      {
        "input": "n = 5",
        "output": "[0,1,1,2,1,2]"
      }
    ],
    "testcases": [
      {
        "input": "n = 2",
        "output": "[0,1,1]"
      },
      {
        "input": "n = 5",
        "output": "[0,1,1,2,1,2]"
      }
    ]
  },
  {
    "id": 286,
    "title": "Flatten Nested List Iterator",
    "slug": "flatten-nested-list-iterator",
    "difficulty": "Medium",
    "topics": [
      "dfs"
    ],
    "statement": "You are given a nested list of integers nestedList. Each element is either an integer or a list whose elements may also be integers or other lists. Implement an iterator to flatten it. Implement the NestedIterator class: Your code will be tested with the following pseudocode: If res matches the expected flattened list, then your code will be judged as correct. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nestedList = [[1,1],2,[1,1]]",
        "output": "[1,1,2,1,1]"
      },
      {
        "input": "nestedList = [1,[4,[6]]]",
        "output": "[1,4,6]"
      }
    ],
    "testcases": [
      {
        "input": "nestedList = [[1,1],2,[1,1]]",
        "output": "[1,1,2,1,1]"
      },
      {
        "input": "nestedList = [1,[4,[6]]]",
        "output": "[1,4,6]"
      }
    ]
  },
  {
    "id": 287,
    "title": "Power of Four",
    "slug": "power-of-four",
    "difficulty": "Easy",
    "topics": [
      "math"
    ],
    "statement": "Given an integer n, return true if it is a power of four. Otherwise, return false. An integer n is a power of four, if there exists an integer x such that n == 4x. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 16",
        "output": "true"
      },
      {
        "input": "n = 5",
        "output": "false"
      },
      {
        "input": "n = 1",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "n = 16",
        "output": "true"
      },
      {
        "input": "n = 5",
        "output": "false"
      },
      {
        "input": "n = 1",
        "output": "true"
      }
    ]
  },
  {
    "id": 288,
    "title": "Integer Break",
    "slug": "integer-break",
    "difficulty": "Medium",
    "topics": [
      "math",
      "dp"
    ],
    "statement": "Given an integer n, break it into the sum of k positive integers, where k >= 2, and maximize the product of those integers. Return the maximum product you can get. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 2",
        "output": "1"
      },
      {
        "input": "n = 10",
        "output": "36"
      }
    ],
    "testcases": [
      {
        "input": "n = 2",
        "output": "1"
      },
      {
        "input": "n = 10",
        "output": "36"
      }
    ]
  },
  {
    "id": 289,
    "title": "Reverse String",
    "slug": "reverse-string",
    "difficulty": "Easy",
    "topics": [
      "strings"
    ],
    "statement": "Write a function that reverses a string. The input string is given as an array of characters s. You must do this by modifying the input array in-place with O(1) extra memory. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = [\"h\",\"e\",\"l\",\"l\",\"o\"]",
        "output": "[\"o\",\"l\",\"l\",\"e\",\"h\"]"
      },
      {
        "input": "s = [\"H\",\"a\",\"n\",\"n\",\"a\",\"h\"]",
        "output": "[\"h\",\"a\",\"n\",\"n\",\"a\",\"H\"]"
      }
    ],
    "testcases": [
      {
        "input": "s = [\"h\",\"e\",\"l\",\"l\",\"o\"]",
        "output": "[\"o\",\"l\",\"l\",\"e\",\"h\"]"
      },
      {
        "input": "s = [\"H\",\"a\",\"n\",\"n\",\"a\",\"h\"]",
        "output": "[\"h\",\"a\",\"n\",\"n\",\"a\",\"H\"]"
      }
    ]
  },
  {
    "id": 290,
    "title": "Reverse Vowels of a String",
    "slug": "reverse-vowels-of-a-string",
    "difficulty": "Easy",
    "topics": [
      "strings"
    ],
    "statement": "Given a string s, reverse only all the vowels in the string and return it. The vowels are 'a', 'e', 'i', 'o', and 'u', and they can appear in both lower and upper cases, more than once. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"IceCreAm\"",
        "output": "\"AceCreIm\""
      },
      {
        "input": "s = \"leetcode\"",
        "output": "\"leotcede\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"IceCreAm\"",
        "output": "\"AceCreIm\""
      },
      {
        "input": "s = \"leetcode\"",
        "output": "\"leotcede\""
      }
    ]
  },
  {
    "id": 291,
    "title": "Top K Frequent Elements",
    "slug": "top-k-frequent-elements",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order. Example 1: Example 2: Constraints: Follow up: Your algorithm's time complexity must be better than O(n log n), where n is the array's size.",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,1,1,2,2,3], k = 2",
        "output": "[1,2]"
      },
      {
        "input": "nums = [1], k = 1",
        "output": "[1]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,1,1,2,2,3], k = 2",
        "output": "[1,2]"
      },
      {
        "input": "nums = [1], k = 1",
        "output": "[1]"
      }
    ]
  },
  {
    "id": 292,
    "title": "Intersection of Two Arrays",
    "slug": "intersection-of-two-arrays",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given two integer arrays nums1 and nums2, return an array of their intersection. Each element in the result must be unique and you may return the result in any order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums1 = [1,2,2,1], nums2 = [2,2]",
        "output": "[2]"
      },
      {
        "input": "nums1 = [4,9,5], nums2 = [9,4,9,8,4]",
        "output": "[9,4]"
      }
    ],
    "testcases": [
      {
        "input": "nums1 = [1,2,2,1], nums2 = [2,2]",
        "output": "[2]"
      },
      {
        "input": "nums1 = [4,9,5], nums2 = [9,4,9,8,4]",
        "output": "[9,4]"
      }
    ]
  },
  {
    "id": 293,
    "title": "Intersection of Two Arrays II",
    "slug": "intersection-of-two-arrays-ii",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given two integer arrays nums1 and nums2, return an array of their intersection. Each element in the result must appear as many times as it shows in both arrays and you may return the result in any order. Example 1: Example 2: Constraints: Follow up:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums1 = [1,2,2,1], nums2 = [2,2]",
        "output": "[2,2]"
      },
      {
        "input": "nums1 = [4,9,5], nums2 = [9,4,9,8,4]",
        "output": "[4,9]"
      }
    ],
    "testcases": [
      {
        "input": "nums1 = [1,2,2,1], nums2 = [2,2]",
        "output": "[2,2]"
      },
      {
        "input": "nums1 = [4,9,5], nums2 = [9,4,9,8,4]",
        "output": "[4,9]"
      }
    ]
  },
  {
    "id": 294,
    "title": "Data Stream as Disjoint Intervals",
    "slug": "data-stream-as-disjoint-intervals",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "Given a data stream input of non-negative integers a1, a2, ..., an, summarize the numbers seen so far as a list of disjoint intervals. Implement the SummaryRanges class: Example 1: Constraints: Follow up: What if there are lots of merges and the number of disjoint intervals is small compared to the size of the data stream?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 295,
    "title": "Russian Doll Envelopes",
    "slug": "russian-doll-envelopes",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "You are given a 2D array of integers envelopes where envelopes[i] = [wi, hi] represents the width and the height of an envelope. One envelope can fit into another if and only if both the width and height of one envelope are greater than the other envelope's width and height. Return the maximum number of envelopes you can Russian doll (i.e., put one inside the other). Note: You cannot rotate an envelope. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "envelopes = [[5,4],[6,4],[6,7],[2,3]]",
        "output": "3"
      },
      {
        "input": "envelopes = [[1,1],[1,1],[1,1]]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "envelopes = [[5,4],[6,4],[6,7],[2,3]]",
        "output": "3"
      },
      {
        "input": "envelopes = [[1,1],[1,1],[1,1]]",
        "output": "1"
      }
    ]
  },
  {
    "id": 296,
    "title": "Design Twitter",
    "slug": "design-twitter",
    "difficulty": "Medium",
    "topics": [
      "hash"
    ],
    "statement": "Design a simplified version of Twitter where users can post tweets, follow/unfollow another user, and is able to see the 10 most recent tweets in the user's news feed. Implement the Twitter class: Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 297,
    "title": "Count Numbers with Unique Digits",
    "slug": "count-numbers-with-unique-digits",
    "difficulty": "Medium",
    "topics": [
      "math",
      "dp"
    ],
    "statement": "Given an integer n, return the count of all numbers with unique digits, x, where 0 <= x < 10n. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 2",
        "output": "91"
      },
      {
        "input": "n = 0",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "n = 2",
        "output": "91"
      },
      {
        "input": "n = 0",
        "output": "1"
      }
    ]
  },
  {
    "id": 298,
    "title": "Max Sum of Rectangle No Larger Than K",
    "slug": "max-sum-of-rectangle-no-larger-than-k",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "Given an m x n matrix matrix and an integer k, return the max sum of a rectangle in the matrix such that its sum is no larger than k. It is guaranteed that there will be a rectangle with a sum no larger than k. Example 1: Example 2: Constraints: Follow up: What if the number of rows is much larger than the number of columns?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "matrix = [[1,0,1],[0,-2,3]], k = 2",
        "output": "2"
      },
      {
        "input": "matrix = [[2,2,-1]], k = 3",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "matrix = [[1,0,1],[0,-2,3]], k = 2",
        "output": "2"
      },
      {
        "input": "matrix = [[2,2,-1]], k = 3",
        "output": "3"
      }
    ]
  },
  {
    "id": 299,
    "title": "Water and Jug Problem",
    "slug": "water-and-jug-problem",
    "difficulty": "Medium",
    "topics": [
      "math",
      "dfs",
      "bfs"
    ],
    "statement": "You are given two jugs with capacities x liters and y liters. You have an infinite water supply. Return whether the total amount of water in both jugs may reach target using the following operations: Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "x = 3, y = 5, target = 4",
        "output": "true"
      },
      {
        "input": "x = 2, y = 6, target = 5",
        "output": "false"
      },
      {
        "input": "x = 1, y = 2, target = 3",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "x = 3, y = 5, target = 4",
        "output": "true"
      },
      {
        "input": "x = 2, y = 6, target = 5",
        "output": "false"
      },
      {
        "input": "x = 1, y = 2, target = 3",
        "output": "true"
      }
    ]
  },
  {
    "id": 300,
    "title": "Valid Perfect Square",
    "slug": "valid-perfect-square",
    "difficulty": "Easy",
    "topics": [
      "math"
    ],
    "statement": "Given a positive integer num, return true if num is a perfect square or false otherwise. A perfect square is an integer that is the square of an integer. In other words, it is the product of some integer with itself. You must not use any built-in library function, such as sqrt. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "num = 16",
        "output": "true"
      },
      {
        "input": "num = 14",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "num = 16",
        "output": "true"
      },
      {
        "input": "num = 14",
        "output": "false"
      }
    ]
  },
  {
    "id": 301,
    "title": "Largest Divisible Subset",
    "slug": "largest-divisible-subset",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math",
      "dp"
    ],
    "statement": "Given a set of distinct positive integers nums, return the largest subset answer such that every pair (answer[i], answer[j]) of elements in this subset satisfies: If there are multiple solutions, return any of them. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3]",
        "output": "[1,2]"
      },
      {
        "input": "nums = [1,2,4,8]",
        "output": "[1,2,4,8]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3]",
        "output": "[1,2]"
      },
      {
        "input": "nums = [1,2,4,8]",
        "output": "[1,2,4,8]"
      }
    ]
  },
  {
    "id": 302,
    "title": "Sum of Two Integers",
    "slug": "sum-of-two-integers",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "Given two integers a and b, return the sum of the two integers without using the operators + and -. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "a = 1, b = 2",
        "output": "3"
      },
      {
        "input": "a = 2, b = 3",
        "output": "5"
      }
    ],
    "testcases": [
      {
        "input": "a = 1, b = 2",
        "output": "3"
      },
      {
        "input": "a = 2, b = 3",
        "output": "5"
      }
    ]
  },
  {
    "id": 303,
    "title": "Super Pow",
    "slug": "super-pow",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "Your task is to calculate ab mod 1337 where a is a positive integer and b is an extremely large positive integer given in the form of an array. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "a = 2, b = [3]",
        "output": "8"
      },
      {
        "input": "a = 2, b = [1,0]",
        "output": "1024"
      },
      {
        "input": "a = 1, b = [4,3,3,8,5,2]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "a = 2, b = [3]",
        "output": "8"
      },
      {
        "input": "a = 2, b = [1,0]",
        "output": "1024"
      },
      {
        "input": "a = 1, b = [4,3,3,8,5,2]",
        "output": "1"
      }
    ]
  },
  {
    "id": 304,
    "title": "Find K Pairs with Smallest Sums",
    "slug": "find-k-pairs-with-smallest-sums",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "You are given two integer arrays nums1 and nums2 sorted in non-decreasing order and an integer k. Define a pair (u, v) which consists of one element from the first array and one element from the second array. Return the k pairs (u1, v1), (u2, v2), ..., (uk, vk) with the smallest sums. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums1 = [1,7,11], nums2 = [2,4,6], k = 3",
        "output": "[[1,2],[1,4],[1,6]]"
      },
      {
        "input": "nums1 = [1,1,2], nums2 = [1,2,3], k = 2",
        "output": "[[1,1],[1,1]]"
      }
    ],
    "testcases": [
      {
        "input": "nums1 = [1,7,11], nums2 = [2,4,6], k = 3",
        "output": "[[1,2],[1,4],[1,6]]"
      },
      {
        "input": "nums1 = [1,1,2], nums2 = [1,2,3], k = 2",
        "output": "[[1,1],[1,1]]"
      }
    ]
  },
  {
    "id": 305,
    "title": "Guess Number Higher or Lower",
    "slug": "guess-number-higher-or-lower",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "We are playing the Guess Game. The game is as follows: I pick a number from 1 to n. You have to guess which number I picked. Every time you guess wrong, I will tell you whether the number I picked is higher or lower than your guess. You call a pre-defined API int guess(int num), which returns three possible results: Return the number that I picked. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 10, pick = 6",
        "output": "6"
      },
      {
        "input": "n = 1, pick = 1",
        "output": "1"
      },
      {
        "input": "n = 2, pick = 1",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "n = 10, pick = 6",
        "output": "6"
      },
      {
        "input": "n = 1, pick = 1",
        "output": "1"
      },
      {
        "input": "n = 2, pick = 1",
        "output": "1"
      }
    ]
  },
  {
    "id": 306,
    "title": "Guess Number Higher or Lower II",
    "slug": "guess-number-higher-or-lower-ii",
    "difficulty": "Medium",
    "topics": [
      "math",
      "dp"
    ],
    "statement": "We are playing the Guessing Game. The game will work as follows: Given a particular n, return the minimum amount of money you need to guarantee a win regardless of what number I pick. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 10",
        "output": "16"
      },
      {
        "input": "n = 1",
        "output": "0"
      },
      {
        "input": "n = 2",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "n = 10",
        "output": "16"
      },
      {
        "input": "n = 1",
        "output": "0"
      },
      {
        "input": "n = 2",
        "output": "1"
      }
    ]
  },
  {
    "id": 307,
    "title": "Wiggle Subsequence",
    "slug": "wiggle-subsequence",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp",
      "greedy"
    ],
    "statement": "A wiggle sequence is a sequence where the differences between successive numbers strictly alternate between positive and negative. The first difference (if one exists) may be either positive or negative. A sequence with one element and a sequence with two non-equal elements are trivially wiggle sequences. A subsequence is obtained by deleting some elements (possibly zero) from the original sequence, leaving the remaining elements in their original order. Given an integer array nums, return the length of the longest wiggle subsequence of nums. Example 1: Example 2: Example 3: Constraints: Follow up: Could you solve this in O(n) time?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,7,4,9,2,5]",
        "output": "6"
      },
      {
        "input": "nums = [1,17,5,10,13,15,10,5,16,8]",
        "output": "7"
      },
      {
        "input": "nums = [1,2,3,4,5,6,7,8,9]",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,7,4,9,2,5]",
        "output": "6"
      },
      {
        "input": "nums = [1,17,5,10,13,15,10,5,16,8]",
        "output": "7"
      },
      {
        "input": "nums = [1,2,3,4,5,6,7,8,9]",
        "output": "2"
      }
    ]
  },
  {
    "id": 308,
    "title": "Combination Sum IV",
    "slug": "combination-sum-iv",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "Given an array of distinct integers nums and a target integer target, return the number of possible combinations that add up to target. The test cases are generated so that the answer can fit in a 32-bit integer. Example 1: Example 2: Constraints: Follow up: What if negative numbers are allowed in the given array? How does it change the problem? What limitation we need to add to the question to allow negative numbers?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3], target = 4",
        "output": "7"
      },
      {
        "input": "nums = [9], target = 3",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3], target = 4",
        "output": "7"
      },
      {
        "input": "nums = [9], target = 3",
        "output": "0"
      }
    ]
  },
  {
    "id": 309,
    "title": "Kth Smallest Element in a Sorted Matrix",
    "slug": "kth-smallest-element-in-a-sorted-matrix",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an n x n matrix where each of the rows and columns is sorted in ascending order, return the kth smallest element in the matrix. Note that it is the kth smallest element in the sorted order, not the kth distinct element. You must find a solution with a memory complexity better than O(n2). Example 1: Example 2: Constraints: Follow up:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "matrix = [[1,5,9],[10,11,13],[12,13,15]], k = 8",
        "output": "13"
      },
      {
        "input": "matrix = [[-5]], k = 1",
        "output": "-5"
      }
    ],
    "testcases": [
      {
        "input": "matrix = [[1,5,9],[10,11,13],[12,13,15]], k = 8",
        "output": "13"
      },
      {
        "input": "matrix = [[-5]], k = 1",
        "output": "-5"
      }
    ]
  },
  {
    "id": 310,
    "title": "Insert Delete GetRandom O(1)",
    "slug": "insert-delete-getrandom-o1",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash",
      "math"
    ],
    "statement": "Implement the RandomizedSet class: You must implement the functions of the class such that each function works in average O(1) time complexity. Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 311,
    "title": "Insert Delete GetRandom O(1) - Duplicates allowed",
    "slug": "insert-delete-getrandom-o1-duplicates-allowed",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "hash",
      "math"
    ],
    "statement": "RandomizedCollection is a data structure that contains a collection of numbers, possibly duplicates (i.e., a multiset). It should support inserting and removing specific elements and also reporting a random element. Implement the RandomizedCollection class: You must implement the functions of the class such that each function works on average O(1) time complexity. Note: The test cases are generated such that getRandom will only be called if there is at least one item in the RandomizedCollection. Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 312,
    "title": "Linked List Random Node",
    "slug": "linked-list-random-node",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "Given a singly linked list, return a random node's value from the linked list. Each node must have the same probability of being chosen. Implement the Solution class: Example 1: Constraints: Follow up:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 313,
    "title": "Ransom Note",
    "slug": "ransom-note",
    "difficulty": "Easy",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "Given two strings ransomNote and magazine, return true if ransomNote can be constructed by using the letters from magazine and false otherwise. Each letter in magazine can only be used once in ransomNote. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "ransomNote = \"a\", magazine = \"b\"",
        "output": "false"
      },
      {
        "input": "ransomNote = \"aa\", magazine = \"ab\"",
        "output": "false"
      },
      {
        "input": "ransomNote = \"aa\", magazine = \"aab\"",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "ransomNote = \"a\", magazine = \"b\"",
        "output": "false"
      },
      {
        "input": "ransomNote = \"aa\", magazine = \"ab\"",
        "output": "false"
      },
      {
        "input": "ransomNote = \"aa\", magazine = \"aab\"",
        "output": "true"
      }
    ]
  },
  {
    "id": 314,
    "title": "Shuffle an Array",
    "slug": "shuffle-an-array",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math"
    ],
    "statement": "Given an integer array nums, design an algorithm to randomly shuffle the array. All permutations of the array should be equally likely as a result of the shuffling. Implement the Solution class: Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 315,
    "title": "Mini Parser",
    "slug": "mini-parser",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "dfs"
    ],
    "statement": "Given a string s represents the serialization of a nested list, implement a parser to deserialize it and return the deserialized NestedInteger. Each element is either an integer or a list whose elements may also be integers or other lists. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"324\"",
        "output": "324"
      },
      {
        "input": "s = \"[123,[456,[789]]]\"",
        "output": "[123,[456,[789]]]"
      }
    ],
    "testcases": [
      {
        "input": "s = \"324\"",
        "output": "324"
      },
      {
        "input": "s = \"[123,[456,[789]]]\"",
        "output": "[123,[456,[789]]]"
      }
    ]
  },
  {
    "id": 316,
    "title": "Lexicographical Numbers",
    "slug": "lexicographical-numbers",
    "difficulty": "Medium",
    "topics": [
      "dfs"
    ],
    "statement": "Given an integer n, return all the numbers in the range [1, n] sorted in lexicographical order. You must write an algorithm that runs in O(n) time and uses O(1) extra space. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 13",
        "output": "[1,10,11,12,13,2,3,4,5,6,7,8,9]"
      },
      {
        "input": "n = 2",
        "output": "[1,2]"
      }
    ],
    "testcases": [
      {
        "input": "n = 13",
        "output": "[1,10,11,12,13,2,3,4,5,6,7,8,9]"
      },
      {
        "input": "n = 2",
        "output": "[1,2]"
      }
    ]
  },
  {
    "id": 317,
    "title": "First Unique Character in a String",
    "slug": "first-unique-character-in-a-string",
    "difficulty": "Easy",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "Given a string s, find the first non-repeating character in it and return its index. If it does not exist, return -1. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"leetcode\"",
        "output": "0"
      },
      {
        "input": "s = \"loveleetcode\"",
        "output": "2"
      },
      {
        "input": "s = \"aabb\"",
        "output": "-1"
      }
    ],
    "testcases": [
      {
        "input": "s = \"leetcode\"",
        "output": "0"
      },
      {
        "input": "s = \"loveleetcode\"",
        "output": "2"
      },
      {
        "input": "s = \"aabb\"",
        "output": "-1"
      }
    ]
  },
  {
    "id": 318,
    "title": "Longest Absolute File Path",
    "slug": "longest-absolute-file-path",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "dfs"
    ],
    "statement": "Suppose we have a file system that stores both files and directories. An example of one system is represented in the following picture: Here, we have dir as the only directory in the root. dir contains two subdirectories, subdir1 and subdir2. subdir1 contains a file file1.ext and subdirectory subsubdir1. subdir2 contains a subdirectory subsubdir2, which contains a file file2.ext. In text form, it looks like this (with ⟶ representing the tab character): If we were to write this representation in code, it will look like this: \"dir\\n\\tsubdir1\\n\\t\\tfile1.ext\\n\\t\\tsubsubdir1\\n\\tsubdir2\\n\\t\\tsubsubdir2\\n\\t\\t\\tfile2.ext\". Note that the '\\n' and '\\t' are the new-line and tab characters. Every file and directory has a unique absolute path in the file system, which is the order of directories that must be opened to reach the file/directory itself, all concatenated by '/'s. Using the above example, the absolute path to file2.ext is \"dir/subdir2/subsubdir2/file2.ext\". Each directory name consists of letters, digits, and/or spaces. Each file name is of the form name.extension, where name and extension consist of letters, digits, and/or spaces. Given a string input representing the file system in the explained format, return the length of the longest absolute path to a file in the abstracted file system. If there is no file in the system, return 0. Note that the testcases are generated such that the file system is valid and no file or directory name has length 0. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "input = \"dir\\n\\tsubdir1\\n\\tsubdir2\\n\\t\\tfile.ext\"",
        "output": "20"
      },
      {
        "input": "input = \"dir\\n\\tsubdir1\\n\\t\\tfile1.ext\\n\\t\\tsubsubdir1\\n\\tsubdir2\\n\\t\\tsubsubdir2\\n\\t\\t\\tfile2.ext\"",
        "output": "32"
      },
      {
        "input": "input = \"a\"",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "input = \"dir\\n\\tsubdir1\\n\\tsubdir2\\n\\t\\tfile.ext\"",
        "output": "20"
      },
      {
        "input": "input = \"dir\\n\\tsubdir1\\n\\t\\tfile1.ext\\n\\t\\tsubsubdir1\\n\\tsubdir2\\n\\t\\tsubsubdir2\\n\\t\\t\\tfile2.ext\"",
        "output": "32"
      },
      {
        "input": "input = \"a\"",
        "output": "0"
      }
    ]
  },
  {
    "id": 319,
    "title": "Find the Difference",
    "slug": "find-the-difference",
    "difficulty": "Easy",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "You are given two strings s and t. String t is generated by random shuffling string s and then add one more letter at a random position. Return the letter that was added to t. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"abcd\", t = \"abcde\"",
        "output": "\"e\""
      },
      {
        "input": "s = \"\", t = \"y\"",
        "output": "\"y\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"abcd\", t = \"abcde\"",
        "output": "\"e\""
      },
      {
        "input": "s = \"\", t = \"y\"",
        "output": "\"y\""
      }
    ]
  },
  {
    "id": 320,
    "title": "Elimination Game",
    "slug": "elimination-game",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "You have a list arr of all integers in the range [1, n] sorted in a strictly increasing order. Apply the following algorithm on arr: Given the integer n, return the last number that remains in arr. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 9",
        "output": "6"
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "n = 9",
        "output": "6"
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ]
  },
  {
    "id": 321,
    "title": "Perfect Rectangle",
    "slug": "perfect-rectangle",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "hash",
      "math"
    ],
    "statement": "Given an array rectangles where rectangles[i] = [xi, yi, ai, bi] represents an axis-aligned rectangle. The bottom-left point of the rectangle is (xi, yi) and the top-right point of it is (ai, bi). Return true if all the rectangles together form an exact cover of a rectangular region. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "rectangles = [[1,1,3,3],[3,1,4,2],[3,2,4,4],[1,3,2,4],[2,3,3,4]]",
        "output": "true"
      },
      {
        "input": "rectangles = [[1,1,2,3],[1,3,2,4],[3,1,4,2],[3,2,4,4]]",
        "output": "false"
      },
      {
        "input": "rectangles = [[1,1,3,3],[3,1,4,2],[1,3,2,4],[2,2,4,4]]",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "rectangles = [[1,1,3,3],[3,1,4,2],[3,2,4,4],[1,3,2,4],[2,3,3,4]]",
        "output": "true"
      },
      {
        "input": "rectangles = [[1,1,2,3],[1,3,2,4],[3,1,4,2],[3,2,4,4]]",
        "output": "false"
      },
      {
        "input": "rectangles = [[1,1,3,3],[3,1,4,2],[1,3,2,4],[2,2,4,4]]",
        "output": "false"
      }
    ]
  },
  {
    "id": 322,
    "title": "Is Subsequence",
    "slug": "is-subsequence",
    "difficulty": "Easy",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "Given two strings s and t, return true if s is a subsequence of t, or false otherwise. A subsequence of a string is a new string that is formed from the original string by deleting some (can be none) of the characters without disturbing the relative positions of the remaining characters. (i.e., \"ace\" is a subsequence of \"abcde\" while \"aec\" is not). Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"abc\", t = \"ahbgdc\"",
        "output": "true"
      },
      {
        "input": "s = \"axc\", t = \"ahbgdc\"",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "s = \"abc\", t = \"ahbgdc\"",
        "output": "true"
      },
      {
        "input": "s = \"axc\", t = \"ahbgdc\"",
        "output": "false"
      }
    ]
  },
  {
    "id": 323,
    "title": "UTF-8 Validation",
    "slug": "utf-8-validation",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array data representing the data, return whether it is a valid UTF-8 encoding (i.e. it translates to a sequence of valid UTF-8 encoded characters). A character in UTF8 can be from 1 to 4 bytes long, subjected to the following rules: This is how the UTF-8 encoding would work: x denotes a bit in the binary form of a byte that may be either 0 or 1. Note: The input is an array of integers. Only the least significant 8 bits of each integer is used to store the data. This means each integer represents only 1 byte of data. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "data = [197,130,1]",
        "output": "true"
      },
      {
        "input": "data = [235,140,4]",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "data = [197,130,1]",
        "output": "true"
      },
      {
        "input": "data = [235,140,4]",
        "output": "false"
      }
    ]
  },
  {
    "id": 324,
    "title": "Decode String",
    "slug": "decode-string",
    "difficulty": "Medium",
    "topics": [
      "strings"
    ],
    "statement": "Given an encoded string, return its decoded string. The encoding rule is: k[encoded_string], where the encoded_string inside the square brackets is being repeated exactly k times. Note that k is guaranteed to be a positive integer. You may assume that the input string is always valid; there are no extra white spaces, square brackets are well-formed, etc. Furthermore, you may assume that the original data does not contain any digits and that digits are only for those repeat numbers, k. For example, there will not be input like 3a or 2[4]. The test cases are generated so that the length of the output will never exceed 105. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"3[a]2[bc]\"",
        "output": "\"aaabcbc\""
      },
      {
        "input": "s = \"3[a2[c]]\"",
        "output": "\"accaccacc\""
      },
      {
        "input": "s = \"2[abc]3[cd]ef\"",
        "output": "\"abcabccdcdcdef\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"3[a]2[bc]\"",
        "output": "\"aaabcbc\""
      },
      {
        "input": "s = \"3[a2[c]]\"",
        "output": "\"accaccacc\""
      },
      {
        "input": "s = \"2[abc]3[cd]ef\"",
        "output": "\"abcabccdcdcdef\""
      }
    ]
  },
  {
    "id": 325,
    "title": "Longest Substring with At Least K Repeating Characters",
    "slug": "longest-substring-with-at-least-k-repeating-characters",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "Given a string s and an integer k, return the length of the longest substring of s such that the frequency of each character in this substring is greater than or equal to k. if no such substring exists, return 0. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"aaabb\", k = 3",
        "output": "3"
      },
      {
        "input": "s = \"ababbc\", k = 2",
        "output": "5"
      }
    ],
    "testcases": [
      {
        "input": "s = \"aaabb\", k = 3",
        "output": "3"
      },
      {
        "input": "s = \"ababbc\", k = 2",
        "output": "5"
      }
    ]
  },
  {
    "id": 326,
    "title": "Rotate Function",
    "slug": "rotate-function",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math",
      "dp"
    ],
    "statement": "You are given an integer array nums of length n. Assume arrk to be an array obtained by rotating nums by k positions clock-wise. We define the rotation function F on nums as follow: Return the maximum value of F(0), F(1), ..., F(n-1). The test cases are generated so that the answer fits in a 32-bit integer. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [4,3,2,6]",
        "output": "26"
      },
      {
        "input": "nums = [100]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "nums = [4,3,2,6]",
        "output": "26"
      },
      {
        "input": "nums = [100]",
        "output": "0"
      }
    ]
  },
  {
    "id": 327,
    "title": "Integer Replacement",
    "slug": "integer-replacement",
    "difficulty": "Medium",
    "topics": [
      "dp",
      "greedy"
    ],
    "statement": "Given a positive integer n, you can apply one of the following operations: Return the minimum number of operations needed for n to become 1. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 8",
        "output": "3"
      },
      {
        "input": "n = 7",
        "output": "4"
      },
      {
        "input": "n = 4",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "n = 8",
        "output": "3"
      },
      {
        "input": "n = 7",
        "output": "4"
      },
      {
        "input": "n = 4",
        "output": "2"
      }
    ]
  },
  {
    "id": 328,
    "title": "Random Pick Index",
    "slug": "random-pick-index",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "math"
    ],
    "statement": "Given an integer array nums with possible duplicates, randomly output the index of a given target number. You can assume that the given target number must exist in the array. Implement the Solution class: Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 329,
    "title": "Evaluate Division",
    "slug": "evaluate-division",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "strings",
      "dfs",
      "bfs",
      "graphs"
    ],
    "statement": "You are given an array of variable pairs equations and an array of real numbers values, where equations[i] = [Ai, Bi] and values[i] represent the equation Ai / Bi = values[i]. Each Ai or Bi is a string that represents a single variable. You are also given some queries, where queries[j] = [Cj, Dj] represents the jth query where you must find the answer for Cj / Dj = ?. Return the answers to all queries. If a single answer cannot be determined, return -1.0. Note: The input is always valid. You may assume that evaluating the queries will not result in division by zero and that there is no contradiction. Note: The variables that do not occur in the list of equations are undefined, so the answer cannot be determined for them. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "equations = [[\"a\",\"b\"],[\"b\",\"c\"]], values = [2.0,3.0], queries = [[\"a\",\"c\"],[\"b\",\"a\"],[\"a\",\"e\"],[\"a\",\"a\"],[\"x\",\"x\"]]",
        "output": "[6.00000,0.50000,-1.00000,1.00000,-1.00000]"
      },
      {
        "input": "equations = [[\"a\",\"b\"],[\"b\",\"c\"],[\"bc\",\"cd\"]], values = [1.5,2.5,5.0], queries = [[\"a\",\"c\"],[\"c\",\"b\"],[\"bc\",\"cd\"],[\"cd\",\"bc\"]]",
        "output": "[3.75000,0.40000,5.00000,0.20000]"
      },
      {
        "input": "equations = [[\"a\",\"b\"]], values = [0.5], queries = [[\"a\",\"b\"],[\"b\",\"a\"],[\"a\",\"c\"],[\"x\",\"y\"]]",
        "output": "[0.50000,2.00000,-1.00000,-1.00000]"
      }
    ],
    "testcases": [
      {
        "input": "equations = [[\"a\",\"b\"],[\"b\",\"c\"]], values = [2.0,3.0], queries = [[\"a\",\"c\"],[\"b\",\"a\"],[\"a\",\"e\"],[\"a\",\"a\"],[\"x\",\"x\"]]",
        "output": "[6.00000,0.50000,-1.00000,1.00000,-1.00000]"
      },
      {
        "input": "equations = [[\"a\",\"b\"],[\"b\",\"c\"],[\"bc\",\"cd\"]], values = [1.5,2.5,5.0], queries = [[\"a\",\"c\"],[\"c\",\"b\"],[\"bc\",\"cd\"],[\"cd\",\"bc\"]]",
        "output": "[3.75000,0.40000,5.00000,0.20000]"
      },
      {
        "input": "equations = [[\"a\",\"b\"]], values = [0.5], queries = [[\"a\",\"b\"],[\"b\",\"a\"],[\"a\",\"c\"],[\"x\",\"y\"]]",
        "output": "[0.50000,2.00000,-1.00000,-1.00000]"
      }
    ]
  },
  {
    "id": 330,
    "title": "Nth Digit",
    "slug": "nth-digit",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "Given an integer n, return the nth digit of the infinite integer sequence [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, ...]. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 3",
        "output": "3"
      },
      {
        "input": "n = 11",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "n = 3",
        "output": "3"
      },
      {
        "input": "n = 11",
        "output": "0"
      }
    ]
  },
  {
    "id": 331,
    "title": "Binary Watch",
    "slug": "binary-watch",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "A binary watch has 4 LEDs on the top to represent the hours (0-11), and 6 LEDs on the bottom to represent the minutes (0-59). Each LED represents a zero or one, with the least significant bit on the right. Given an integer turnedOn which represents the number of LEDs that are currently on (ignoring the PM), return all possible times the watch could represent. You may return the answer in any order. The hour must not contain a leading zero. The minute must consist of two digits and may contain a leading zero. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "turnedOn = 1",
        "output": "[\"0:01\",\"0:02\",\"0:04\",\"0:08\",\"0:16\",\"0:32\",\"1:00\",\"2:00\",\"4:00\",\"8:00\"]"
      },
      {
        "input": "turnedOn = 9",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "turnedOn = 1",
        "output": "[\"0:01\",\"0:02\",\"0:04\",\"0:08\",\"0:16\",\"0:32\",\"1:00\",\"2:00\",\"4:00\",\"8:00\"]"
      },
      {
        "input": "turnedOn = 9",
        "output": "[]"
      }
    ]
  },
  {
    "id": 332,
    "title": "Remove K Digits",
    "slug": "remove-k-digits",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "greedy"
    ],
    "statement": "Given string num representing a non-negative integer num, and an integer k, return the smallest possible integer after removing k digits from num. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "num = \"1432219\", k = 3",
        "output": "\"1219\""
      },
      {
        "input": "num = \"10200\", k = 1",
        "output": "\"200\""
      },
      {
        "input": "num = \"10\", k = 2",
        "output": "\"0\""
      }
    ],
    "testcases": [
      {
        "input": "num = \"1432219\", k = 3",
        "output": "\"1219\""
      },
      {
        "input": "num = \"10200\", k = 1",
        "output": "\"200\""
      },
      {
        "input": "num = \"10\", k = 2",
        "output": "\"0\""
      }
    ]
  },
  {
    "id": 333,
    "title": "Frog Jump",
    "slug": "frog-jump",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "A frog is crossing a river. The river is divided into some number of units, and at each unit, there may or may not exist a stone. The frog can jump on a stone, but it must not jump into the water. Given a list of stones positions (in units) in sorted ascending order, determine if the frog can cross the river by landing on the last stone. Initially, the frog is on the first stone and assumes the first jump must be 1 unit. If the frog's last jump was k units, its next jump must be either k - 1, k, or k + 1 units. The frog can only jump in the forward direction. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "stones = [0,1,3,5,6,8,12,17]",
        "output": "true"
      },
      {
        "input": "stones = [0,1,2,3,4,8,9,11]",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "stones = [0,1,3,5,6,8,12,17]",
        "output": "true"
      },
      {
        "input": "stones = [0,1,2,3,4,8,9,11]",
        "output": "false"
      }
    ]
  },
  {
    "id": 334,
    "title": "Sum of Left Leaves",
    "slug": "sum-of-left-leaves",
    "difficulty": "Easy",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "Given the root of a binary tree, return the sum of all left leaves. A leaf is a node with no children. A left leaf is a leaf that is the left child of another node. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "24"
      },
      {
        "input": "root = [1]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "24"
      },
      {
        "input": "root = [1]",
        "output": "0"
      }
    ]
  },
  {
    "id": 335,
    "title": "Convert a Number to Hexadecimal",
    "slug": "convert-a-number-to-hexadecimal",
    "difficulty": "Easy",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Given a 32-bit integer num, return a string representing its hexadecimal representation. For negative integers, two’s complement method is used. All the letters in the answer string should be lowercase characters, and there should not be any leading zeros in the answer except for the zero itself. Note: You are not allowed to use any built-in library method to directly solve this problem. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "num = 26",
        "output": "\"1a\""
      },
      {
        "input": "num = -1",
        "output": "\"ffffffff\""
      }
    ],
    "testcases": [
      {
        "input": "num = 26",
        "output": "\"1a\""
      },
      {
        "input": "num = -1",
        "output": "\"ffffffff\""
      }
    ]
  },
  {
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
  },
  {
    "id": 337,
    "title": "Trapping Rain Water II",
    "slug": "trapping-rain-water-ii",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "bfs"
    ],
    "statement": "Given an m x n integer matrix heightMap representing the height of each unit cell in a 2D elevation map, return the volume of water it can trap after raining. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "heightMap = [[1,4,3,1,3,2],[3,2,1,3,2,4],[2,3,3,2,3,1]]",
        "output": "4"
      },
      {
        "input": "heightMap = [[3,3,3,3,3],[3,2,2,2,3],[3,2,1,2,3],[3,2,2,2,3],[3,3,3,3,3]]",
        "output": "10"
      }
    ],
    "testcases": [
      {
        "input": "heightMap = [[1,4,3,1,3,2],[3,2,1,3,2,4],[2,3,3,2,3,1]]",
        "output": "4"
      },
      {
        "input": "heightMap = [[3,3,3,3,3],[3,2,2,2,3],[3,2,1,2,3],[3,2,2,2,3],[3,3,3,3,3]]",
        "output": "10"
      }
    ]
  },
  {
    "id": 338,
    "title": "Longest Palindrome",
    "slug": "longest-palindrome",
    "difficulty": "Easy",
    "topics": [
      "hash",
      "strings",
      "greedy"
    ],
    "statement": "Given a string s which consists of lowercase or uppercase letters, return the length of the longest palindrome that can be built with those letters. Letters are case sensitive, for example, \"Aa\" is not considered a palindrome. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"abccccdd\"",
        "output": "7"
      },
      {
        "input": "s = \"a\"",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "s = \"abccccdd\"",
        "output": "7"
      },
      {
        "input": "s = \"a\"",
        "output": "1"
      }
    ]
  },
  {
    "id": 339,
    "title": "Split Array Largest Sum",
    "slug": "split-array-largest-sum",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "dp",
      "greedy"
    ],
    "statement": "Given an integer array nums and an integer k, split nums into k non-empty subarrays such that the largest sum of any subarray is minimized. Return the minimized largest sum of the split. A subarray is a contiguous part of the array. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [7,2,5,10,8], k = 2",
        "output": "18"
      },
      {
        "input": "nums = [1,2,3,4,5], k = 2",
        "output": "9"
      }
    ],
    "testcases": [
      {
        "input": "nums = [7,2,5,10,8], k = 2",
        "output": "18"
      },
      {
        "input": "nums = [1,2,3,4,5], k = 2",
        "output": "9"
      }
    ]
  },
  {
    "id": 340,
    "title": "Fizz Buzz",
    "slug": "fizz-buzz",
    "difficulty": "Easy",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Given an integer n, return a string array answer (1-indexed) where: Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 3",
        "output": "[\"1\",\"2\",\"Fizz\"]"
      },
      {
        "input": "n = 5",
        "output": "[\"1\",\"2\",\"Fizz\",\"4\",\"Buzz\"]"
      },
      {
        "input": "n = 15",
        "output": "[\"1\",\"2\",\"Fizz\",\"4\",\"Buzz\",\"Fizz\",\"7\",\"8\",\"Fizz\",\"Buzz\",\"11\",\"Fizz\",\"13\",\"14\",\"FizzBuzz\"]"
      }
    ],
    "testcases": [
      {
        "input": "n = 3",
        "output": "[\"1\",\"2\",\"Fizz\"]"
      },
      {
        "input": "n = 5",
        "output": "[\"1\",\"2\",\"Fizz\",\"4\",\"Buzz\"]"
      },
      {
        "input": "n = 15",
        "output": "[\"1\",\"2\",\"Fizz\",\"4\",\"Buzz\",\"Fizz\",\"7\",\"8\",\"Fizz\",\"Buzz\",\"11\",\"Fizz\",\"13\",\"14\",\"FizzBuzz\"]"
      }
    ]
  },
  {
    "id": 341,
    "title": "Arithmetic Slices",
    "slug": "arithmetic-slices",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "An integer array is called arithmetic if it consists of at least three elements and if the difference between any two consecutive elements is the same. Given an integer array nums, return the number of arithmetic subarrays of nums. A subarray is a contiguous subsequence of the array. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3,4]",
        "output": "3"
      },
      {
        "input": "nums = [1]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3,4]",
        "output": "3"
      },
      {
        "input": "nums = [1]",
        "output": "0"
      }
    ]
  },
  {
    "id": 342,
    "title": "Third Maximum Number",
    "slug": "third-maximum-number",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums, return the third distinct maximum number in this array. If the third maximum does not exist, return the maximum number. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [3,2,1]",
        "output": "1"
      },
      {
        "input": "nums = [1,2]",
        "output": "2"
      },
      {
        "input": "nums = [2,2,3,1]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "nums = [3,2,1]",
        "output": "1"
      },
      {
        "input": "nums = [1,2]",
        "output": "2"
      },
      {
        "input": "nums = [2,2,3,1]",
        "output": "1"
      }
    ]
  },
  {
    "id": 343,
    "title": "Add Strings",
    "slug": "add-strings",
    "difficulty": "Easy",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Given two non-negative integers, num1 and num2 represented as string, return the sum of num1 and num2 as a string. You must solve the problem without using any built-in library for handling large integers (such as BigInteger). You must also not convert the inputs to integers directly. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "num1 = \"11\", num2 = \"123\"",
        "output": "\"134\""
      },
      {
        "input": "num1 = \"456\", num2 = \"77\"",
        "output": "\"533\""
      },
      {
        "input": "num1 = \"0\", num2 = \"0\"",
        "output": "\"0\""
      }
    ],
    "testcases": [
      {
        "input": "num1 = \"11\", num2 = \"123\"",
        "output": "\"134\""
      },
      {
        "input": "num1 = \"456\", num2 = \"77\"",
        "output": "\"533\""
      },
      {
        "input": "num1 = \"0\", num2 = \"0\"",
        "output": "\"0\""
      }
    ]
  },
  {
    "id": 344,
    "title": "Partition Equal Subset Sum",
    "slug": "partition-equal-subset-sum",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "Given an integer array nums, return true if you can partition the array into two subsets such that the sum of the elements in both subsets is equal or false otherwise. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,5,11,5]",
        "output": "true"
      },
      {
        "input": "nums = [1,2,3,5]",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,5,11,5]",
        "output": "true"
      },
      {
        "input": "nums = [1,2,3,5]",
        "output": "false"
      }
    ]
  },
  {
    "id": 345,
    "title": "Pacific Atlantic Water Flow",
    "slug": "pacific-atlantic-water-flow",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dfs",
      "bfs"
    ],
    "statement": "There is an m x n rectangular island that borders both the Pacific Ocean and Atlantic Ocean. The Pacific Ocean touches the island's left and top edges, and the Atlantic Ocean touches the island's right and bottom edges. The island is partitioned into a grid of square cells. You are given an m x n integer matrix heights where heights[r][c] represents the height above sea level of the cell at coordinate (r, c). The island receives a lot of rain, and the rain water can flow to neighboring cells directly north, south, east, and west if the neighboring cell's height is less than or equal to the current cell's height. Water can flow from any cell adjacent to an ocean into the ocean. Return a 2D list of grid coordinates result where result[i] = [ri, ci] denotes that rain water can flow from cell (ri, ci) to both the Pacific and Atlantic oceans. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]",
        "output": "[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]"
      },
      {
        "input": "heights = [[1]]",
        "output": "[[0,0]]"
      }
    ],
    "testcases": [
      {
        "input": "heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]",
        "output": "[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]"
      },
      {
        "input": "heights = [[1]]",
        "output": "[[0,0]]"
      }
    ]
  },
  {
    "id": 346,
    "title": "Battleships in a Board",
    "slug": "battleships-in-a-board",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dfs"
    ],
    "statement": "Given an m x n matrix board where each cell is a battleship 'X' or empty '.', return the number of the battleships on board. Battleships can only be placed horizontally or vertically on board. In other words, they can only be made of the shape 1 x k (1 row, k columns) or k x 1 (k rows, 1 column), where k can be of any size. At least one horizontal or vertical cell separates between two battleships (i.e., there are no adjacent battleships). Example 1: Example 2: Constraints: Follow up: Could you do it in one-pass, using only O(1) extra memory and without modifying the values board?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "board = [[\"X\",\".\",\".\",\"X\"],[\".\",\".\",\".\",\"X\"],[\".\",\".\",\".\",\"X\"]]",
        "output": "2"
      },
      {
        "input": "board = [[\".\"]]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "board = [[\"X\",\".\",\".\",\"X\"],[\".\",\".\",\".\",\"X\"],[\".\",\".\",\".\",\"X\"]]",
        "output": "2"
      },
      {
        "input": "board = [[\".\"]]",
        "output": "0"
      }
    ]
  },
  {
    "id": 347,
    "title": "Strong Password Checker",
    "slug": "strong-password-checker",
    "difficulty": "Hard",
    "topics": [
      "strings",
      "greedy"
    ],
    "statement": "A password is considered strong if the below conditions are all met: Given a string password, return the minimum number of steps required to make password strong. if password is already strong, return 0. In one step, you can: Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "password = \"a\"",
        "output": "5"
      },
      {
        "input": "password = \"aA1\"",
        "output": "3"
      },
      {
        "input": "password = \"1337C0d3\"",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "password = \"a\"",
        "output": "5"
      },
      {
        "input": "password = \"aA1\"",
        "output": "3"
      },
      {
        "input": "password = \"1337C0d3\"",
        "output": "0"
      }
    ]
  },
  {
    "id": 348,
    "title": "Maximum XOR of Two Numbers in an Array",
    "slug": "maximum-xor-of-two-numbers-in-an-array",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an integer array nums, return the maximum result of nums[i] XOR nums[j], where 0 <= i <= j < n. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [3,10,5,25,2,8]",
        "output": "28"
      },
      {
        "input": "nums = [14,70,53,83,49,91,36,80,92,51,66,70]",
        "output": "127"
      }
    ],
    "testcases": [
      {
        "input": "nums = [3,10,5,25,2,8]",
        "output": "28"
      },
      {
        "input": "nums = [14,70,53,83,49,91,36,80,92,51,66,70]",
        "output": "127"
      }
    ]
  },
  {
    "id": 349,
    "title": "Reconstruct Original Digits from English",
    "slug": "reconstruct-original-digits-from-english",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "math",
      "strings"
    ],
    "statement": "Given a string s containing an out-of-order English representation of digits 0-9, return the digits in ascending order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"owoztneoer\"",
        "output": "\"012\""
      },
      {
        "input": "s = \"fviefuro\"",
        "output": "\"45\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"owoztneoer\"",
        "output": "\"012\""
      },
      {
        "input": "s = \"fviefuro\"",
        "output": "\"45\""
      }
    ]
  },
  {
    "id": 350,
    "title": "Longest Repeating Character Replacement",
    "slug": "longest-repeating-character-replacement",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times. Return the length of the longest substring containing the same letter you can get after performing the above operations. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"ABAB\", k = 2",
        "output": "4"
      },
      {
        "input": "s = \"AABABBA\", k = 1",
        "output": "4"
      }
    ],
    "testcases": [
      {
        "input": "s = \"ABAB\", k = 2",
        "output": "4"
      },
      {
        "input": "s = \"AABABBA\", k = 1",
        "output": "4"
      }
    ]
  },
  {
    "id": 351,
    "title": "Construct Quad Tree",
    "slug": "construct-quad-tree",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given a n * n matrix grid of 0's and 1's only. We want to represent grid with a Quad-Tree. Return the root of the Quad-Tree representing grid. A Quad-Tree is a tree data structure in which each internal node has exactly four children. Besides, each node has two attributes: We can construct a Quad-Tree from a two-dimensional area using the following steps: If you want to know more about the Quad-Tree, you can refer to the wiki. Quad-Tree format: You don't need to read this section for solving the problem. This is only if you want to understand the output format here. The output represents the serialized format of a Quad-Tree using level order traversal, where null signifies a path terminator where no node exists below. It is very similar to the serialization of the binary tree. The only difference is that the node is represented as a list [isLeaf, val]. If the value of isLeaf or val is True we represent it as 1 in the list [isLeaf, val] and if the value of isLeaf or val is False we represent it as 0. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "grid = [[0,1],[1,0]]",
        "output": "[[0,1],[1,0],[1,1],[1,1],[1,0]]"
      },
      {
        "input": "grid = [[1,1,1,1,0,0,0,0],[1,1,1,1,0,0,0,0],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,0,0,0,0],[1,1,1,1,0,0,0,0],[1,1,1,1,0,0,0,0],[1,1,1,1,0,0,0,0]]",
        "output": "[[0,1],[1,1],[0,1],[1,1],[1,0],null,null,null,null,[1,0],[1,0],[1,1],[1,1]]"
      }
    ],
    "testcases": [
      {
        "input": "grid = [[0,1],[1,0]]",
        "output": "[[0,1],[1,0],[1,1],[1,1],[1,0]]"
      },
      {
        "input": "grid = [[1,1,1,1,0,0,0,0],[1,1,1,1,0,0,0,0],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,0,0,0,0],[1,1,1,1,0,0,0,0],[1,1,1,1,0,0,0,0],[1,1,1,1,0,0,0,0]]",
        "output": "[[0,1],[1,1],[0,1],[1,1],[1,0],null,null,null,null,[1,0],[1,0],[1,1],[1,1]]"
      }
    ]
  },
  {
    "id": 352,
    "title": "N-ary Tree Level Order Traversal",
    "slug": "n-ary-tree-level-order-traversal",
    "difficulty": "Medium",
    "topics": [
      "bfs"
    ],
    "statement": "Given an n-ary tree, return the level order traversal of its nodes' values. Nary-Tree input serialization is represented in their level order traversal, each group of children is separated by the null value (See examples). Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,null,3,2,4,null,5,6]",
        "output": "[[1],[3,2,4],[5,6]]"
      },
      {
        "input": "root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]",
        "output": "[[1],[2,3,4,5],[6,7,8,9,10],[11,12,13],[14]]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,null,3,2,4,null,5,6]",
        "output": "[[1],[3,2,4],[5,6]]"
      },
      {
        "input": "root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]",
        "output": "[[1],[2,3,4,5],[6,7,8,9,10],[11,12,13],[14]]"
      }
    ]
  },
  {
    "id": 353,
    "title": "Flatten a Multilevel Doubly Linked List",
    "slug": "flatten-a-multilevel-doubly-linked-list",
    "difficulty": "Medium",
    "topics": [
      "dfs"
    ],
    "statement": "You are given a doubly linked list, which contains nodes that have a next pointer, a previous pointer, and an additional child pointer. This child pointer may or may not point to a separate doubly linked list, also containing these special nodes. These child lists may have one or more children of their own, and so on, to produce a multilevel data structure as shown in the example below. Given the head of the first level of the list, flatten the list so that all the nodes appear in a single-level, doubly linked list. Let curr be a node with a child list. The nodes in the child list should appear after curr and before curr.next in the flattened list. Return the head of the flattened list. The nodes in the list must have all of their child pointers set to null. Example 1: Example 2: Example 3: Constraints: How the multilevel linked list is represented in test cases: We use the multilevel linked list from Example 1 above: The serialization of each level is as follows: To serialize all levels together, we will add nulls in each level to signify no node connects to the upper node of the previous level. The serialization becomes: Merging the serialization of each level and removing trailing nulls we obtain:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5,6,null,null,null,7,8,9,10,null,null,11,12]",
        "output": "[1,2,3,7,8,11,12,9,10,4,5,6]"
      },
      {
        "input": "head = [1,2,null,3]",
        "output": "[1,3,2]"
      },
      {
        "input": "head = []",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "head = [1,2,3,4,5,6,null,null,null,7,8,9,10,null,null,11,12]",
        "output": "[1,2,3,7,8,11,12,9,10,4,5,6]"
      },
      {
        "input": "head = [1,2,null,3]",
        "output": "[1,3,2]"
      },
      {
        "input": "head = []",
        "output": "[]"
      }
    ]
  },
  {
    "id": 354,
    "title": "All O`one Data Structure",
    "slug": "all-oone-data-structure",
    "difficulty": "Hard",
    "topics": [
      "hash"
    ],
    "statement": "Design a data structure to store the strings' count with the ability to return the strings with minimum and maximum counts. Implement the AllOne class: Note that each function must run in O(1) average time complexity. Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 355,
    "title": "Minimum Genetic Mutation",
    "slug": "minimum-genetic-mutation",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "strings",
      "bfs"
    ],
    "statement": "A gene string can be represented by an 8-character long string, with choices from 'A', 'C', 'G', and 'T'. Suppose we need to investigate a mutation from a gene string startGene to a gene string endGene where one mutation is defined as one single character changed in the gene string. There is also a gene bank bank that records all the valid gene mutations. A gene must be in bank to make it a valid gene string. Given the two gene strings startGene and endGene and the gene bank bank, return the minimum number of mutations needed to mutate from startGene to endGene. If there is no such a mutation, return -1. Note that the starting point is assumed to be valid, so it might not be included in the bank. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "startGene = \"AACCGGTT\", endGene = \"AACCGGTA\", bank = [\"AACCGGTA\"]",
        "output": "1"
      },
      {
        "input": "startGene = \"AACCGGTT\", endGene = \"AAACGGTA\", bank = [\"AACCGGTA\",\"AACCGCTA\",\"AAACGGTA\"]",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "startGene = \"AACCGGTT\", endGene = \"AACCGGTA\", bank = [\"AACCGGTA\"]",
        "output": "1"
      },
      {
        "input": "startGene = \"AACCGGTT\", endGene = \"AAACGGTA\", bank = [\"AACCGGTA\",\"AACCGCTA\",\"AAACGGTA\"]",
        "output": "2"
      }
    ]
  },
  {
    "id": 356,
    "title": "Number of Segments in a String",
    "slug": "number-of-segments-in-a-string",
    "difficulty": "Easy",
    "topics": [
      "strings"
    ],
    "statement": "Given a string s, return the number of segments in the string. A segment is defined to be a contiguous sequence of non-space characters. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"Hello, my name is John\"",
        "output": "5"
      },
      {
        "input": "s = \"Hello\"",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "s = \"Hello, my name is John\"",
        "output": "5"
      },
      {
        "input": "s = \"Hello\"",
        "output": "1"
      }
    ]
  },
  {
    "id": 357,
    "title": "Non-overlapping Intervals",
    "slug": "non-overlapping-intervals",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp",
      "greedy"
    ],
    "statement": "Given an array of intervals intervals where intervals[i] = [starti, endi], return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping. Note that intervals which only touch at a point are non-overlapping. For example, [1, 2] and [2, 3] are non-overlapping. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "intervals = [[1,2],[2,3],[3,4],[1,3]]",
        "output": "1"
      },
      {
        "input": "intervals = [[1,2],[1,2],[1,2]]",
        "output": "2"
      },
      {
        "input": "intervals = [[1,2],[2,3]]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "intervals = [[1,2],[2,3],[3,4],[1,3]]",
        "output": "1"
      },
      {
        "input": "intervals = [[1,2],[1,2],[1,2]]",
        "output": "2"
      },
      {
        "input": "intervals = [[1,2],[2,3]]",
        "output": "0"
      }
    ]
  },
  {
    "id": 358,
    "title": "Path Sum III",
    "slug": "path-sum-iii",
    "difficulty": "Medium",
    "topics": [
      "dfs"
    ],
    "statement": "Given the root of a binary tree and an integer targetSum, return the number of paths where the sum of the values along the path equals targetSum. The path does not need to start or end at the root or a leaf, but it must go downwards (i.e., traveling only from parent nodes to child nodes). Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8",
        "output": "3"
      },
      {
        "input": "root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8",
        "output": "3"
      },
      {
        "input": "root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22",
        "output": "3"
      }
    ]
  },
  {
    "id": 359,
    "title": "Find All Anagrams in a String",
    "slug": "find-all-anagrams-in-a-string",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "Given two strings s and p, return an array of all the start indices of p's anagrams in s. You may return the answer in any order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"cbaebabacd\", p = \"abc\"",
        "output": "[0,6]"
      },
      {
        "input": "s = \"abab\", p = \"ab\"",
        "output": "[0,1,2]"
      }
    ],
    "testcases": [
      {
        "input": "s = \"cbaebabacd\", p = \"abc\"",
        "output": "[0,6]"
      },
      {
        "input": "s = \"abab\", p = \"ab\"",
        "output": "[0,1,2]"
      }
    ]
  },
  {
    "id": 360,
    "title": "K-th Smallest in Lexicographical Order",
    "slug": "k-th-smallest-in-lexicographical-order",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "Given two integers n and k, return the kth lexicographically smallest integer in the range [1, n]. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 13, k = 2",
        "output": "10"
      },
      {
        "input": "n = 1, k = 1",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "n = 13, k = 2",
        "output": "10"
      },
      {
        "input": "n = 1, k = 1",
        "output": "1"
      }
    ]
  },
  {
    "id": 361,
    "title": "Arranging Coins",
    "slug": "arranging-coins",
    "difficulty": "Easy",
    "topics": [
      "math"
    ],
    "statement": "You have n coins and you want to build a staircase with these coins. The staircase consists of k rows where the ith row has exactly i coins. The last row of the staircase may be incomplete. Given the integer n, return the number of complete rows of the staircase you will build. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 5",
        "output": "2"
      },
      {
        "input": "n = 8",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "n = 5",
        "output": "2"
      },
      {
        "input": "n = 8",
        "output": "3"
      }
    ]
  },
  {
    "id": 362,
    "title": "Find All Duplicates in an Array",
    "slug": "find-all-duplicates-in-an-array",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an integer array nums of length n where all the integers of nums are in the range [1, n] and each integer appears at most twice, return an array of all the integers that appears twice. You must write an algorithm that runs in O(n) time and uses only constant auxiliary space, excluding the space needed to store the output Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [4,3,2,7,8,2,3,1]",
        "output": "[2,3]"
      },
      {
        "input": "nums = [1,1,2]",
        "output": "[1]"
      },
      {
        "input": "nums = [1]",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [4,3,2,7,8,2,3,1]",
        "output": "[2,3]"
      },
      {
        "input": "nums = [1,1,2]",
        "output": "[1]"
      },
      {
        "input": "nums = [1]",
        "output": "[]"
      }
    ]
  },
  {
    "id": 363,
    "title": "String Compression",
    "slug": "string-compression",
    "difficulty": "Medium",
    "topics": [
      "strings"
    ],
    "statement": "Given an array of characters chars, compress it using the following algorithm: Begin with an empty string s. For each group of consecutive repeating characters in chars: The compressed string s should not be returned separately, but instead, be stored in the input character array chars. Note that group lengths that are 10 or longer will be split into multiple characters in chars. After you are done modifying the input array, return the new length of the array. You must write an algorithm that uses only constant extra space. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "chars = [\"a\",\"a\",\"b\",\"b\",\"c\",\"c\",\"c\"]",
        "output": "Return 6, and the first 6 characters of the input array should be: [\"a\",\"2\",\"b\",\"2\",\"c\",\"3\"]"
      },
      {
        "input": "chars = [\"a\"]",
        "output": "Return 1, and the first character of the input array should be: [\"a\"]"
      },
      {
        "input": "chars = [\"a\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\"]",
        "output": "Return 4, and the first 4 characters of the input array should be: [\"a\",\"b\",\"1\",\"2\"]."
      }
    ],
    "testcases": [
      {
        "input": "chars = [\"a\",\"a\",\"b\",\"b\",\"c\",\"c\",\"c\"]",
        "output": "Return 6, and the first 6 characters of the input array should be: [\"a\",\"2\",\"b\",\"2\",\"c\",\"3\"]"
      },
      {
        "input": "chars = [\"a\"]",
        "output": "Return 1, and the first character of the input array should be: [\"a\"]"
      },
      {
        "input": "chars = [\"a\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\"]",
        "output": "Return 4, and the first 4 characters of the input array should be: [\"a\",\"b\",\"1\",\"2\"]."
      }
    ]
  },
  {
    "id": 364,
    "title": "Add Two Numbers II",
    "slug": "add-two-numbers-ii",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "You are given two non-empty linked lists representing two non-negative integers. The most significant digit comes first and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list. You may assume the two numbers do not contain any leading zero, except the number 0 itself. Example 1: Example 2: Example 3: Constraints: Follow up: Could you solve it without reversing the input lists?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "l1 = [7,2,4,3], l2 = [5,6,4]",
        "output": "[7,8,0,7]"
      },
      {
        "input": "l1 = [2,4,3], l2 = [5,6,4]",
        "output": "[8,0,7]"
      },
      {
        "input": "l1 = [0], l2 = [0]",
        "output": "[0]"
      }
    ],
    "testcases": [
      {
        "input": "l1 = [7,2,4,3], l2 = [5,6,4]",
        "output": "[7,8,0,7]"
      },
      {
        "input": "l1 = [2,4,3], l2 = [5,6,4]",
        "output": "[8,0,7]"
      },
      {
        "input": "l1 = [0], l2 = [0]",
        "output": "[0]"
      }
    ]
  },
  {
    "id": 365,
    "title": "Arithmetic Slices II - Subsequence",
    "slug": "arithmetic-slices-ii-subsequence",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "Given an integer array nums, return the number of all the arithmetic subsequences of nums. A sequence of numbers is called arithmetic if it consists of at least three elements and if the difference between any two consecutive elements is the same. A subsequence of an array is a sequence that can be formed by removing some elements (possibly none) of the array. The test cases are generated so that the answer fits in 32-bit integer. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [2,4,6,8,10]",
        "output": "7"
      },
      {
        "input": "nums = [7,7,7,7,7]",
        "output": "16"
      }
    ],
    "testcases": [
      {
        "input": "nums = [2,4,6,8,10]",
        "output": "7"
      },
      {
        "input": "nums = [7,7,7,7,7]",
        "output": "16"
      }
    ]
  },
  {
    "id": 366,
    "title": "Number of Boomerangs",
    "slug": "number-of-boomerangs",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash",
      "math"
    ],
    "statement": "You are given n points in the plane that are all distinct, where points[i] = [xi, yi]. A boomerang is a tuple of points (i, j, k) such that the distance between i and j equals the distance between i and k (the order of the tuple matters). Return the number of boomerangs. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "points = [[0,0],[1,0],[2,0]]",
        "output": "2"
      },
      {
        "input": "points = [[1,1],[2,2],[3,3]]",
        "output": "2"
      },
      {
        "input": "points = [[1,1]]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "points = [[0,0],[1,0],[2,0]]",
        "output": "2"
      },
      {
        "input": "points = [[1,1],[2,2],[3,3]]",
        "output": "2"
      },
      {
        "input": "points = [[1,1]]",
        "output": "0"
      }
    ]
  },
  {
    "id": 367,
    "title": "Find All Numbers Disappeared in an Array",
    "slug": "find-all-numbers-disappeared-in-an-array",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an array nums of n integers where nums[i] is in the range [1, n], return an array of all the integers in the range [1, n] that do not appear in nums. Example 1: Example 2: Constraints: Follow up: Could you do it without extra space and in O(n) runtime? You may assume the returned list does not count as extra space.",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [4,3,2,7,8,2,3,1]",
        "output": "[5,6]"
      },
      {
        "input": "nums = [1,1]",
        "output": "[2]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [4,3,2,7,8,2,3,1]",
        "output": "[5,6]"
      },
      {
        "input": "nums = [1,1]",
        "output": "[2]"
      }
    ]
  },
  {
    "id": 368,
    "title": "Serialize and Deserialize BST",
    "slug": "serialize-and-deserialize-bst",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "dfs",
      "bfs"
    ],
    "statement": "Serialization is converting a data structure or object into a sequence of bits so that it can be stored in a file or memory buffer, or transmitted across a network connection link to be reconstructed later in the same or another computer environment. Design an algorithm to serialize and deserialize a binary search tree. There is no restriction on how your serialization/deserialization algorithm should work. You need to ensure that a binary search tree can be serialized to a string, and this string can be deserialized to the original tree structure. The encoded string should be as compact as possible. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [2,1,3]",
        "output": "[2,1,3]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "root = [2,1,3]",
        "output": "[2,1,3]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ]
  },
  {
    "id": 369,
    "title": "Delete Node in a BST",
    "slug": "delete-node-in-a-bst",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given a root node reference of a BST and a key, delete the node with the given key in the BST. Return the root node reference (possibly updated) of the BST. Basically, the deletion can be divided into two stages: Example 1: Example 2: Example 3: Constraints: Follow up: Could you solve it with time complexity O(height of tree)?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [5,3,6,2,4,null,7], key = 3",
        "output": "[5,4,6,2,null,null,7]"
      },
      {
        "input": "root = [5,3,6,2,4,null,7], key = 0",
        "output": "[5,3,6,2,4,null,7]"
      },
      {
        "input": "root = [], key = 0",
        "output": "[]"
      }
    ],
    "testcases": [
      {
        "input": "root = [5,3,6,2,4,null,7], key = 3",
        "output": "[5,4,6,2,null,null,7]"
      },
      {
        "input": "root = [5,3,6,2,4,null,7], key = 0",
        "output": "[5,3,6,2,4,null,7]"
      },
      {
        "input": "root = [], key = 0",
        "output": "[]"
      }
    ]
  },
  {
    "id": 370,
    "title": "Sort Characters By Frequency",
    "slug": "sort-characters-by-frequency",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "Given a string s, sort it in decreasing order based on the frequency of the characters. The frequency of a character is the number of times it appears in the string. Return the sorted string. If there are multiple answers, return any of them. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"tree\"",
        "output": "\"eert\""
      },
      {
        "input": "s = \"cccaaa\"",
        "output": "\"aaaccc\""
      },
      {
        "input": "s = \"Aabb\"",
        "output": "\"bbAa\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"tree\"",
        "output": "\"eert\""
      },
      {
        "input": "s = \"cccaaa\"",
        "output": "\"aaaccc\""
      },
      {
        "input": "s = \"Aabb\"",
        "output": "\"bbAa\""
      }
    ]
  },
  {
    "id": 371,
    "title": "Minimum Number of Arrows to Burst Balloons",
    "slug": "minimum-number-of-arrows-to-burst-balloons",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "There are some spherical balloons taped onto a flat wall that represents the XY-plane. The balloons are represented as a 2D integer array points where points[i] = [xstart, xend] denotes a balloon whose horizontal diameter stretches between xstart and xend. You do not know the exact y-coordinates of the balloons. Arrows can be shot up directly vertically (in the positive y-direction) from different points along the x-axis. A balloon with xstart and xend is burst by an arrow shot at x if xstart <= x <= xend. There is no limit to the number of arrows that can be shot. A shot arrow keeps traveling up infinitely, bursting any balloons in its path. Given the array points, return the minimum number of arrows that must be shot to burst all balloons. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "points = [[10,16],[2,8],[1,6],[7,12]]",
        "output": "2"
      },
      {
        "input": "points = [[1,2],[3,4],[5,6],[7,8]]",
        "output": "4"
      },
      {
        "input": "points = [[1,2],[2,3],[3,4],[4,5]]",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "points = [[10,16],[2,8],[1,6],[7,12]]",
        "output": "2"
      },
      {
        "input": "points = [[1,2],[3,4],[5,6],[7,8]]",
        "output": "4"
      },
      {
        "input": "points = [[1,2],[2,3],[3,4],[4,5]]",
        "output": "2"
      }
    ]
  },
  {
    "id": 372,
    "title": "Minimum Moves to Equal Array Elements",
    "slug": "minimum-moves-to-equal-array-elements",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math"
    ],
    "statement": "Given an integer array nums of size n, return the minimum number of moves required to make all array elements equal. In one move, you can increment n - 1 elements of the array by 1. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3]",
        "output": "3"
      },
      {
        "input": "nums = [1,1,1]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3]",
        "output": "3"
      },
      {
        "input": "nums = [1,1,1]",
        "output": "0"
      }
    ]
  },
  {
    "id": 373,
    "title": "4Sum II",
    "slug": "4sum-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given four integer arrays nums1, nums2, nums3, and nums4 all of length n, return the number of tuples (i, j, k, l) such that: Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums1 = [1,2], nums2 = [-2,-1], nums3 = [-1,2], nums4 = [0,2]",
        "output": "2"
      },
      {
        "input": "nums1 = [0], nums2 = [0], nums3 = [0], nums4 = [0]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "nums1 = [1,2], nums2 = [-2,-1], nums3 = [-1,2], nums4 = [0,2]",
        "output": "2"
      },
      {
        "input": "nums1 = [0], nums2 = [0], nums3 = [0], nums4 = [0]",
        "output": "1"
      }
    ]
  },
  {
    "id": 374,
    "title": "Assign Cookies",
    "slug": "assign-cookies",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "Assume you are an awesome parent and want to give your children some cookies. But, you should give each child at most one cookie. Each child i has a greed factor g[i], which is the minimum size of a cookie that the child will be content with; and each cookie j has a size s[j]. If s[j] >= g[i], we can assign the cookie j to the child i, and the child i will be content. Your goal is to maximize the number of your content children and output the maximum number. Example 1: Example 2: Constraints: Note: This question is the same as 2410: Maximum Matching of Players With Trainers.",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "g = [1,2,3], s = [1,1]",
        "output": "1"
      },
      {
        "input": "g = [1,2], s = [1,2,3]",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "g = [1,2,3], s = [1,1]",
        "output": "1"
      },
      {
        "input": "g = [1,2], s = [1,2,3]",
        "output": "2"
      }
    ]
  },
  {
    "id": 375,
    "title": "132 Pattern",
    "slug": "132-pattern",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an array of n integers nums, a 132 pattern is a subsequence of three integers nums[i], nums[j] and nums[k] such that i < j < k and nums[i] < nums[k] < nums[j]. Return true if there is a 132 pattern in nums, otherwise, return false. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3,4]",
        "output": "false"
      },
      {
        "input": "nums = [3,1,4,2]",
        "output": "true"
      },
      {
        "input": "nums = [-1,3,2,0]",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3,4]",
        "output": "false"
      },
      {
        "input": "nums = [3,1,4,2]",
        "output": "true"
      },
      {
        "input": "nums = [-1,3,2,0]",
        "output": "true"
      }
    ]
  },
  {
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
  },
  {
    "id": 377,
    "title": "Poor Pigs",
    "slug": "poor-pigs",
    "difficulty": "Hard",
    "topics": [
      "math",
      "dp"
    ],
    "statement": "There are buckets buckets of liquid, where exactly one of the buckets is poisonous. To figure out which one is poisonous, you feed some number of (poor) pigs the liquid to see whether they will die or not. Unfortunately, you only have minutesToTest minutes to determine which bucket is poisonous. You can feed the pigs according to these steps: Given buckets, minutesToDie, and minutesToTest, return the minimum number of pigs needed to figure out which bucket is poisonous within the allotted time. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "buckets = 4, minutesToDie = 15, minutesToTest = 15",
        "output": "2"
      },
      {
        "input": "buckets = 4, minutesToDie = 15, minutesToTest = 30",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "buckets = 4, minutesToDie = 15, minutesToTest = 15",
        "output": "2"
      },
      {
        "input": "buckets = 4, minutesToDie = 15, minutesToTest = 30",
        "output": "2"
      }
    ]
  },
  {
    "id": 378,
    "title": "Repeated Substring Pattern",
    "slug": "repeated-substring-pattern",
    "difficulty": "Easy",
    "topics": [
      "strings"
    ],
    "statement": "Given a string s, check if it can be constructed by taking a substring of it and appending multiple copies of the substring together. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"abab\"",
        "output": "true"
      },
      {
        "input": "s = \"aba\"",
        "output": "false"
      },
      {
        "input": "s = \"abcabcabcabc\"",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "s = \"abab\"",
        "output": "true"
      },
      {
        "input": "s = \"aba\"",
        "output": "false"
      },
      {
        "input": "s = \"abcabcabcabc\"",
        "output": "true"
      }
    ]
  },
  {
    "id": 379,
    "title": "LFU Cache",
    "slug": "lfu-cache",
    "difficulty": "Hard",
    "topics": [
      "hash"
    ],
    "statement": "Design and implement a data structure for a Least Frequently Used (LFU) cache. Implement the LFUCache class: To determine the least frequently used key, a use counter is maintained for each key in the cache. The key with the smallest use counter is the least frequently used key. When a key is first inserted into the cache, its use counter is set to 1 (due to the put operation). The use counter for a key in the cache is incremented either a get or put operation is called on it. The functions get and put must each run in O(1) average time complexity. Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 380,
    "title": "Hamming Distance",
    "slug": "hamming-distance",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "The Hamming distance between two integers is the number of positions at which the corresponding bits are different. Given two integers x and y, return the Hamming distance between them. Example 1: Example 2: Constraints: Note: This question is the same as 2220: Minimum Bit Flips to Convert Number.",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "x = 1, y = 4",
        "output": "2"
      },
      {
        "input": "x = 3, y = 1",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "x = 1, y = 4",
        "output": "2"
      },
      {
        "input": "x = 3, y = 1",
        "output": "1"
      }
    ]
  },
  {
    "id": 381,
    "title": "Minimum Moves to Equal Array Elements II",
    "slug": "minimum-moves-to-equal-array-elements-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math"
    ],
    "statement": "Given an integer array nums of size n, return the minimum number of moves required to make all array elements equal. In one move, you can increment or decrement an element of the array by 1. Test cases are designed so that the answer will fit in a 32-bit integer. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,2,3]",
        "output": "2"
      },
      {
        "input": "nums = [1,10,2,9]",
        "output": "16"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,2,3]",
        "output": "2"
      },
      {
        "input": "nums = [1,10,2,9]",
        "output": "16"
      }
    ]
  },
  {
    "id": 382,
    "title": "Island Perimeter",
    "slug": "island-perimeter",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "dfs",
      "bfs"
    ],
    "statement": "You are given row x col grid representing a map where grid[i][j] = 1 represents land and grid[i][j] = 0 represents water. Grid cells are connected horizontally/vertically (not diagonally). The grid is completely surrounded by water, and there is exactly one island (i.e., one or more connected land cells). The island doesn't have \"lakes\", meaning the water inside isn't connected to the water around the island. One cell is a square with side length 1. The grid is rectangular, width and height don't exceed 100. Determine the perimeter of the island. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "grid = [[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]",
        "output": "16"
      },
      {
        "input": "grid = [[1]]",
        "output": "4"
      },
      {
        "input": "grid = [[1,0]]",
        "output": "4"
      }
    ],
    "testcases": [
      {
        "input": "grid = [[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]",
        "output": "16"
      },
      {
        "input": "grid = [[1]]",
        "output": "4"
      },
      {
        "input": "grid = [[1,0]]",
        "output": "4"
      }
    ]
  },
  {
    "id": 383,
    "title": "Can I Win",
    "slug": "can-i-win",
    "difficulty": "Medium",
    "topics": [
      "math",
      "dp"
    ],
    "statement": "In the \"100 game\" two players take turns adding, to a running total, any integer from 1 to 10. The player who first causes the running total to reach or exceed 100 wins. What if we change the game so that players cannot re-use integers? For example, two players might take turns drawing from a common pool of numbers from 1 to 15 without replacement until they reach a total >= 100. Given two integers maxChoosableInteger and desiredTotal, return true if the first player to move can force a win, otherwise, return false. Assume both players play optimally. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "maxChoosableInteger = 10, desiredTotal = 11",
        "output": "false"
      },
      {
        "input": "maxChoosableInteger = 10, desiredTotal = 0",
        "output": "true"
      },
      {
        "input": "maxChoosableInteger = 10, desiredTotal = 1",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "maxChoosableInteger = 10, desiredTotal = 11",
        "output": "false"
      },
      {
        "input": "maxChoosableInteger = 10, desiredTotal = 0",
        "output": "true"
      },
      {
        "input": "maxChoosableInteger = 10, desiredTotal = 1",
        "output": "true"
      }
    ]
  },
  {
    "id": 384,
    "title": "Count The Repetitions",
    "slug": "count-the-repetitions",
    "difficulty": "Hard",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "We define str = [s, n] as the string str which consists of the string s concatenated n times. We define that string s1 can be obtained from string s2 if we can remove some characters from s2 such that it becomes s1. You are given two strings s1 and s2 and two integers n1 and n2. You have the two strings str1 = [s1, n1] and str2 = [s2, n2]. Return the maximum integer m such that str = [str2, m] can be obtained from str1. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s1 = \"acb\", n1 = 4, s2 = \"ab\", n2 = 2",
        "output": "2"
      },
      {
        "input": "s1 = \"acb\", n1 = 1, s2 = \"acb\", n2 = 1",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "s1 = \"acb\", n1 = 4, s2 = \"ab\", n2 = 2",
        "output": "2"
      },
      {
        "input": "s1 = \"acb\", n1 = 1, s2 = \"acb\", n2 = 1",
        "output": "1"
      }
    ]
  },
  {
    "id": 385,
    "title": "Unique Substrings in Wraparound String",
    "slug": "unique-substrings-in-wraparound-string",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "We define the string base to be the infinite wraparound string of \"abcdefghijklmnopqrstuvwxyz\", so base will look like this: Given a string s, return the number of unique non-empty substrings of s are present in base. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"a\"",
        "output": "1"
      },
      {
        "input": "s = \"cac\"",
        "output": "2"
      },
      {
        "input": "s = \"zab\"",
        "output": "6"
      }
    ],
    "testcases": [
      {
        "input": "s = \"a\"",
        "output": "1"
      },
      {
        "input": "s = \"cac\"",
        "output": "2"
      },
      {
        "input": "s = \"zab\"",
        "output": "6"
      }
    ]
  },
  {
    "id": 386,
    "title": "Validate IP Address",
    "slug": "validate-ip-address",
    "difficulty": "Medium",
    "topics": [
      "strings"
    ],
    "statement": "Given a string queryIP, return \"IPv4\" if IP is a valid IPv4 address, \"IPv6\" if IP is a valid IPv6 address or \"Neither\" if IP is not a correct IP of any type. A valid IPv4 address is an IP in the form \"x1.x2.x3.x4\" where 0 <= xi <= 255 and xi cannot contain leading zeros. For example, \"192.168.1.1\" and \"192.168.1.0\" are valid IPv4 addresses while \"192.168.01.1\", \"192.168.1.00\", and \"192.168@1.1\" are invalid IPv4 addresses. A valid IPv6 address is an IP in the form \"x1:x2:x3:x4:x5:x6:x7:x8\" where: For example, \"2001:0db8:85a3:0000:0000:8a2e:0370:7334\" and \"2001:db8:85a3:0:0:8A2E:0370:7334\" are valid IPv6 addresses, while \"2001:0db8:85a3::8A2E:037j:7334\" and \"02001:0db8:85a3:0000:0000:8a2e:0370:7334\" are invalid IPv6 addresses. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "queryIP = \"172.16.254.1\"",
        "output": "\"IPv4\""
      },
      {
        "input": "queryIP = \"2001:0db8:85a3:0:0:8A2E:0370:7334\"",
        "output": "\"IPv6\""
      },
      {
        "input": "queryIP = \"256.256.256.256\"",
        "output": "\"Neither\""
      }
    ],
    "testcases": [
      {
        "input": "queryIP = \"172.16.254.1\"",
        "output": "\"IPv4\""
      },
      {
        "input": "queryIP = \"2001:0db8:85a3:0:0:8A2E:0370:7334\"",
        "output": "\"IPv6\""
      },
      {
        "input": "queryIP = \"256.256.256.256\"",
        "output": "\"Neither\""
      }
    ]
  },
  {
    "id": 387,
    "title": "Implement Rand10() Using Rand7()",
    "slug": "implement-rand10-using-rand7",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "Given the API rand7() that generates a uniform random integer in the range [1, 7], write a function rand10() that generates a uniform random integer in the range [1, 10]. You can only call the API rand7(), and you shouldn't call any other API. Please do not use a language's built-in random API. Each test case will have one internal argument n, the number of times that your implemented function rand10() will be called while testing. Note that this is not an argument passed to rand10(). Example 1: Example 2: Example 3: Constraints: Follow up:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 1",
        "output": "[2]"
      },
      {
        "input": "n = 2",
        "output": "[2,8]"
      },
      {
        "input": "n = 3",
        "output": "[3,8,10]"
      }
    ],
    "testcases": [
      {
        "input": "n = 1",
        "output": "[2]"
      },
      {
        "input": "n = 2",
        "output": "[2,8]"
      },
      {
        "input": "n = 3",
        "output": "[3,8,10]"
      }
    ]
  },
  {
    "id": 388,
    "title": "Concatenated Words",
    "slug": "concatenated-words",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "strings",
      "dp",
      "dfs"
    ],
    "statement": "Given an array of strings words (without duplicates), return all the concatenated words in the given list of words. A concatenated word is defined as a string that is comprised entirely of at least two shorter words (not necessarily distinct) in the given array. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "words = [\"cat\",\"cats\",\"catsdogcats\",\"dog\",\"dogcatsdog\",\"hippopotamuses\",\"rat\",\"ratcatdogcat\"]",
        "output": "[\"catsdogcats\",\"dogcatsdog\",\"ratcatdogcat\"]"
      },
      {
        "input": "words = [\"cat\",\"dog\",\"catdog\"]",
        "output": "[\"catdog\"]"
      }
    ],
    "testcases": [
      {
        "input": "words = [\"cat\",\"cats\",\"catsdogcats\",\"dog\",\"dogcatsdog\",\"hippopotamuses\",\"rat\",\"ratcatdogcat\"]",
        "output": "[\"catsdogcats\",\"dogcatsdog\",\"ratcatdogcat\"]"
      },
      {
        "input": "words = [\"cat\",\"dog\",\"catdog\"]",
        "output": "[\"catdog\"]"
      }
    ]
  },
  {
    "id": 389,
    "title": "Matchsticks to Square",
    "slug": "matchsticks-to-square",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "You are given an integer array matchsticks where matchsticks[i] is the length of the ith matchstick. You want to use all the matchsticks to make one square. You should not break any stick, but you can link them up, and each matchstick must be used exactly one time. Return true if you can make this square and false otherwise. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "matchsticks = [1,1,2,2,2]",
        "output": "true"
      },
      {
        "input": "matchsticks = [3,3,3,3,4]",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "matchsticks = [1,1,2,2,2]",
        "output": "true"
      },
      {
        "input": "matchsticks = [3,3,3,3,4]",
        "output": "false"
      }
    ]
  },
  {
    "id": 390,
    "title": "Ones and Zeroes",
    "slug": "ones-and-zeroes",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "strings",
      "dp"
    ],
    "statement": "You are given an array of binary strings strs and two integers m and n. Return the size of the largest subset of strs such that there are at most m 0's and n 1's in the subset. A set x is a subset of a set y if all elements of x are also elements of y. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "strs = [\"10\",\"0001\",\"111001\",\"1\",\"0\"], m = 5, n = 3",
        "output": "4"
      },
      {
        "input": "strs = [\"10\",\"0\",\"1\"], m = 1, n = 1",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "strs = [\"10\",\"0001\",\"111001\",\"1\",\"0\"], m = 5, n = 3",
        "output": "4"
      },
      {
        "input": "strs = [\"10\",\"0\",\"1\"], m = 1, n = 1",
        "output": "2"
      }
    ]
  },
  {
    "id": 391,
    "title": "Heaters",
    "slug": "heaters",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Winter is coming! During the contest, your first job is to design a standard heater with a fixed warm radius to warm all the houses. Every house can be warmed, as long as the house is within the heater's warm radius range. Given the positions of houses and heaters on a horizontal line, return the minimum radius standard of heaters so that those heaters could cover all houses. Notice that all the heaters follow your radius standard, and the warm radius will the same. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "houses = [1,2,3], heaters = [2]",
        "output": "1"
      },
      {
        "input": "houses = [1,2,3,4], heaters = [1,4]",
        "output": "1"
      },
      {
        "input": "houses = [1,5], heaters = [2]",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "houses = [1,2,3], heaters = [2]",
        "output": "1"
      },
      {
        "input": "houses = [1,2,3,4], heaters = [1,4]",
        "output": "1"
      },
      {
        "input": "houses = [1,5], heaters = [2]",
        "output": "3"
      }
    ]
  },
  {
    "id": 392,
    "title": "Number Complement",
    "slug": "number-complement",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "The complement of an integer is the integer you get when you flip all the 0's to 1's and all the 1's to 0's in its binary representation. Given an integer num, return its complement. Example 1: Example 2: Constraints: Note: This question is the same as 1009: https://leetcode.com/problems/complement-of-base-10-integer/",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "num = 5",
        "output": "2"
      },
      {
        "input": "num = 1",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "num = 5",
        "output": "2"
      },
      {
        "input": "num = 1",
        "output": "0"
      }
    ]
  },
  {
    "id": 393,
    "title": "Total Hamming Distance",
    "slug": "total-hamming-distance",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math"
    ],
    "statement": "The Hamming distance between two integers is the number of positions at which the corresponding bits are different. Given an integer array nums, return the sum of Hamming distances between all the pairs of the integers in nums. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [4,14,2]",
        "output": "6"
      },
      {
        "input": "nums = [4,14,4]",
        "output": "4"
      }
    ],
    "testcases": [
      {
        "input": "nums = [4,14,2]",
        "output": "6"
      },
      {
        "input": "nums = [4,14,4]",
        "output": "4"
      }
    ]
  },
  {
    "id": 394,
    "title": "Generate Random Point in a Circle",
    "slug": "generate-random-point-in-a-circle",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "Given the radius and the position of the center of a circle, implement the function randPoint which generates a uniform random point inside the circle. Implement the Solution class: Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 395,
    "title": "Largest Palindrome Product",
    "slug": "largest-palindrome-product",
    "difficulty": "Hard",
    "topics": [
      "math"
    ],
    "statement": "Given an integer n, return the largest palindromic integer that can be represented as the product of two n-digits integers. Since the answer can be very large, return it modulo 1337. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 2",
        "output": "987"
      },
      {
        "input": "n = 1",
        "output": "9"
      }
    ],
    "testcases": [
      {
        "input": "n = 2",
        "output": "987"
      },
      {
        "input": "n = 1",
        "output": "9"
      }
    ]
  },
  {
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
  },
  {
    "id": 397,
    "title": "Magical String",
    "slug": "magical-string",
    "difficulty": "Medium",
    "topics": [
      "strings"
    ],
    "statement": "A magical string s consists of only '1' and '2' and obeys the following rules: The first few elements of s is s = \"1221121221221121122……\". If we group the consecutive 1's and 2's in s, it will be \"1 22 11 2 1 22 1 22 11 2 11 22 ......\" and the occurrences of 1's or 2's in each group are \"1 2 2 1 1 2 1 2 2 1 2 2 ......\". You can see that the occurrence sequence is s itself. Given an integer n, return the number of 1's in the first n number in the magical string s. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 6",
        "output": "3"
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "n = 6",
        "output": "3"
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ]
  },
  {
    "id": 398,
    "title": "License Key Formatting",
    "slug": "license-key-formatting",
    "difficulty": "Easy",
    "topics": [
      "strings"
    ],
    "statement": "You are given a license key represented as a string s that consists of only alphanumeric characters and dashes. The string is separated into n + 1 groups by n dashes. You are also given an integer k. We want to reformat the string s such that each group contains exactly k characters, except for the first group, which could be shorter than k but still must contain at least one character. Furthermore, there must be a dash inserted between two groups, and you should convert all lowercase letters to uppercase. Return the reformatted license key. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"5F3Z-2e-9-w\", k = 4",
        "output": "\"5F3Z-2E9W\""
      },
      {
        "input": "s = \"2-5g-3-J\", k = 2",
        "output": "\"2-5G-3J\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"5F3Z-2e-9-w\", k = 4",
        "output": "\"5F3Z-2E9W\""
      },
      {
        "input": "s = \"2-5g-3-J\", k = 2",
        "output": "\"2-5G-3J\""
      }
    ]
  },
  {
    "id": 399,
    "title": "Smallest Good Base",
    "slug": "smallest-good-base",
    "difficulty": "Hard",
    "topics": [
      "math"
    ],
    "statement": "Given an integer n represented as a string, return the smallest good base of n. We call k >= 2 a good base of n, if all digits of n base k are 1's. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = \"13\"",
        "output": "\"3\""
      },
      {
        "input": "n = \"4681\"",
        "output": "\"8\""
      },
      {
        "input": "n = \"1000000000000000000\"",
        "output": "\"999999999999999999\""
      }
    ],
    "testcases": [
      {
        "input": "n = \"13\"",
        "output": "\"3\""
      },
      {
        "input": "n = \"4681\"",
        "output": "\"8\""
      },
      {
        "input": "n = \"1000000000000000000\"",
        "output": "\"999999999999999999\""
      }
    ]
  },
  {
    "id": 400,
    "title": "Max Consecutive Ones",
    "slug": "max-consecutive-ones",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Given a binary array nums, return the maximum number of consecutive 1's in the array. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,1,0,1,1,1]",
        "output": "3"
      },
      {
        "input": "nums = [1,0,1,1,0,1]",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,1,0,1,1,1]",
        "output": "3"
      },
      {
        "input": "nums = [1,0,1,1,0,1]",
        "output": "2"
      }
    ]
  },
  {
    "id": 401,
    "title": "Predict the Winner",
    "slug": "predict-the-winner",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math",
      "dp"
    ],
    "statement": "You are given an integer array nums. Two players are playing a game with this array: player 1 and player 2. Player 1 and player 2 take turns, with player 1 starting first. Both players start the game with a score of 0. At each turn, the player takes one of the numbers from either end of the array (i.e., nums[0] or nums[nums.length - 1]) which reduces the size of the array by 1. The player adds the chosen number to their score. The game ends when there are no more elements in the array. Return true if Player 1 can win the game. If the scores of both players are equal, then player 1 is still the winner, and you should also return true. You may assume that both players are playing optimally. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,5,2]",
        "output": "false"
      },
      {
        "input": "nums = [1,5,233,7]",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,5,2]",
        "output": "false"
      },
      {
        "input": "nums = [1,5,233,7]",
        "output": "true"
      }
    ]
  },
  {
    "id": 402,
    "title": "Zuma Game",
    "slug": "zuma-game",
    "difficulty": "Hard",
    "topics": [
      "strings",
      "dp",
      "bfs"
    ],
    "statement": "You are playing a variation of the game Zuma. In this variation of Zuma, there is a single row of colored balls on a board, where each ball can be colored red 'R', yellow 'Y', blue 'B', green 'G', or white 'W'. You also have several colored balls in your hand. Your goal is to clear all of the balls from the board. On each turn: Given a string board, representing the row of balls on the board, and a string hand, representing the balls in your hand, return the minimum number of balls you have to insert to clear all the balls from the board. If you cannot clear all the balls from the board using the balls in your hand, return -1. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "board = \"WRRBBW\", hand = \"RB\"",
        "output": "-1"
      },
      {
        "input": "board = \"WWRRBBWW\", hand = \"WRBRW\"",
        "output": "2"
      },
      {
        "input": "board = \"G\", hand = \"GGGGG\"",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "board = \"WRRBBW\", hand = \"RB\"",
        "output": "-1"
      },
      {
        "input": "board = \"WWRRBBWW\", hand = \"WRBRW\"",
        "output": "2"
      },
      {
        "input": "board = \"G\", hand = \"GGGGG\"",
        "output": "2"
      }
    ]
  },
  {
    "id": 403,
    "title": "Non-decreasing Subsequences",
    "slug": "non-decreasing-subsequences",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an integer array nums, return all the different possible non-decreasing subsequences of the given array with at least two elements. You may return the answer in any order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [4,6,7,7]",
        "output": "[[4,6],[4,6,7],[4,6,7,7],[4,7],[4,7,7],[6,7],[6,7,7],[7,7]]"
      },
      {
        "input": "nums = [4,4,3,2,1]",
        "output": "[[4,4]]"
      }
    ],
    "testcases": [
      {
        "input": "nums = [4,6,7,7]",
        "output": "[[4,6],[4,6,7],[4,6,7,7],[4,7],[4,7,7],[6,7],[6,7,7],[7,7]]"
      },
      {
        "input": "nums = [4,4,3,2,1]",
        "output": "[[4,4]]"
      }
    ]
  },
  {
    "id": 404,
    "title": "Construct the Rectangle",
    "slug": "construct-the-rectangle",
    "difficulty": "Easy",
    "topics": [
      "math"
    ],
    "statement": "A web developer needs to know how to design a web page's size. So, given a specific rectangular web page’s area, your job by now is to design a rectangular web page, whose length L and width W satisfy the following requirements: Return an array [L, W] where L and W are the length and width of the web page you designed in sequence. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "area = 4",
        "output": "[2,2]"
      },
      {
        "input": "area = 37",
        "output": "[37,1]"
      },
      {
        "input": "area = 122122",
        "output": "[427,286]"
      }
    ],
    "testcases": [
      {
        "input": "area = 4",
        "output": "[2,2]"
      },
      {
        "input": "area = 37",
        "output": "[37,1]"
      },
      {
        "input": "area = 122122",
        "output": "[427,286]"
      }
    ]
  },
  {
    "id": 405,
    "title": "Reverse Pairs",
    "slug": "reverse-pairs",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "Given an integer array nums, return the number of reverse pairs in the array. A reverse pair is a pair (i, j) where: Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,3,2,3,1]",
        "output": "2"
      },
      {
        "input": "nums = [2,4,3,5,1]",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,3,2,3,1]",
        "output": "2"
      },
      {
        "input": "nums = [2,4,3,5,1]",
        "output": "3"
      }
    ]
  },
  {
    "id": 406,
    "title": "Target Sum",
    "slug": "target-sum",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "You are given an integer array nums and an integer target. You want to build an expression out of nums by adding one of the symbols '+' and '-' before each integer in nums and then concatenate all the integers. Return the number of different expressions that you can build, which evaluates to target. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,1,1,1,1], target = 3",
        "output": "5"
      },
      {
        "input": "nums = [1], target = 1",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,1,1,1,1], target = 3",
        "output": "5"
      },
      {
        "input": "nums = [1], target = 1",
        "output": "1"
      }
    ]
  },
  {
    "id": 407,
    "title": "Teemo Attacking",
    "slug": "teemo-attacking",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Our hero Teemo is attacking an enemy Ashe with poison attacks! When Teemo attacks Ashe, Ashe gets poisoned for a exactly duration seconds. More formally, an attack at second t will mean Ashe is poisoned during the inclusive time interval [t, t + duration - 1]. If Teemo attacks again before the poison effect ends, the timer for it is reset, and the poison effect will end duration seconds after the new attack. You are given a non-decreasing integer array timeSeries, where timeSeries[i] denotes that Teemo attacks Ashe at second timeSeries[i], and an integer duration. Return the total number of seconds that Ashe is poisoned. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "timeSeries = [1,4], duration = 2",
        "output": "4"
      },
      {
        "input": "timeSeries = [1,2], duration = 2",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "timeSeries = [1,4], duration = 2",
        "output": "4"
      },
      {
        "input": "timeSeries = [1,2], duration = 2",
        "output": "3"
      }
    ]
  },
  {
    "id": 408,
    "title": "Next Greater Element I",
    "slug": "next-greater-element-i",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "The next greater element of some element x in an array is the first greater element that is to the right of x in the same array. You are given two distinct 0-indexed integer arrays nums1 and nums2, where nums1 is a subset of nums2. For each 0 <= i < nums1.length, find the index j such that nums1[i] == nums2[j] and determine the next greater element of nums2[j] in nums2. If there is no next greater element, then the answer for this query is -1. Return an array ans of length nums1.length such that ans[i] is the next greater element as described above. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums1 = [4,1,2], nums2 = [1,3,4,2]",
        "output": "[-1,3,-1]"
      },
      {
        "input": "nums1 = [2,4], nums2 = [1,2,3,4]",
        "output": "[3,-1]"
      }
    ],
    "testcases": [
      {
        "input": "nums1 = [4,1,2], nums2 = [1,3,4,2]",
        "output": "[-1,3,-1]"
      },
      {
        "input": "nums1 = [2,4], nums2 = [1,2,3,4]",
        "output": "[3,-1]"
      }
    ]
  },
  {
    "id": 409,
    "title": "Random Point in Non-overlapping Rectangles",
    "slug": "random-point-in-non-overlapping-rectangles",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math"
    ],
    "statement": "You are given an array of non-overlapping axis-aligned rectangles rects where rects[i] = [ai, bi, xi, yi] indicates that (ai, bi) is the bottom-left corner point of the ith rectangle and (xi, yi) is the top-right corner point of the ith rectangle. Design an algorithm to pick a random integer point inside the space covered by one of the given rectangles. A point on the perimeter of a rectangle is included in the space covered by the rectangle. Any integer point inside the space covered by one of the given rectangles should be equally likely to be returned. Note that an integer point is a point that has integer coordinates. Implement the Solution class: Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 410,
    "title": "Diagonal Traverse",
    "slug": "diagonal-traverse",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Given an m x n matrix mat, return an array of all the elements of the array in a diagonal order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "mat = [[1,2,3],[4,5,6],[7,8,9]]",
        "output": "[1,2,4,7,5,3,6,8,9]"
      },
      {
        "input": "mat = [[1,2],[3,4]]",
        "output": "[1,2,3,4]"
      }
    ],
    "testcases": [
      {
        "input": "mat = [[1,2,3],[4,5,6],[7,8,9]]",
        "output": "[1,2,4,7,5,3,6,8,9]"
      },
      {
        "input": "mat = [[1,2],[3,4]]",
        "output": "[1,2,3,4]"
      }
    ]
  },
  {
    "id": 411,
    "title": "Keyboard Row",
    "slug": "keyboard-row",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "hash",
      "strings"
    ],
    "statement": "Given an array of strings words, return the words that can be typed using letters of the alphabet on only one row of American keyboard like the image below. Note that the strings are case-insensitive, both lowercased and uppercased of the same letter are treated as if they are at the same row. In the American keyboard: Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "words = [\"Hello\",\"Alaska\",\"Dad\",\"Peace\"]",
        "output": "[\"Alaska\",\"Dad\"]"
      },
      {
        "input": "words = [\"omk\"]",
        "output": "[]"
      },
      {
        "input": "words = [\"adsdf\",\"sfd\"]",
        "output": "[\"adsdf\",\"sfd\"]"
      }
    ],
    "testcases": [
      {
        "input": "words = [\"Hello\",\"Alaska\",\"Dad\",\"Peace\"]",
        "output": "[\"Alaska\",\"Dad\"]"
      },
      {
        "input": "words = [\"omk\"]",
        "output": "[]"
      },
      {
        "input": "words = [\"adsdf\",\"sfd\"]",
        "output": "[\"adsdf\",\"sfd\"]"
      }
    ]
  },
  {
    "id": 412,
    "title": "Find Mode in Binary Search Tree",
    "slug": "find-mode-in-binary-search-tree",
    "difficulty": "Easy",
    "topics": [
      "dfs"
    ],
    "statement": "Given the root of a binary search tree (BST) with duplicates, return all the mode(s) (i.e., the most frequently occurred element) in it. If the tree has more than one mode, return them in any order. Assume a BST is defined as follows: Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,null,2,2]",
        "output": "[2]"
      },
      {
        "input": "root = [0]",
        "output": "[0]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,null,2,2]",
        "output": "[2]"
      },
      {
        "input": "root = [0]",
        "output": "[0]"
      }
    ]
  },
  {
    "id": 413,
    "title": "IPO",
    "slug": "ipo",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "Suppose LeetCode will start its IPO soon. In order to sell a good price of its shares to Venture Capital, LeetCode would like to work on some projects to increase its capital before the IPO. Since it has limited resources, it can only finish at most k distinct projects before the IPO. Help LeetCode design the best way to maximize its total capital after finishing at most k distinct projects. You are given n projects where the ith project has a pure profit profits[i] and a minimum capital of capital[i] is needed to start it. Initially, you have w capital. When you finish a project, you will obtain its pure profit and the profit will be added to your total capital. Pick a list of at most k distinct projects from given projects to maximize your final capital, and return the final maximized capital. The answer is guaranteed to fit in a 32-bit signed integer. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "k = 2, w = 0, profits = [1,2,3], capital = [0,1,1]",
        "output": "4"
      },
      {
        "input": "k = 3, w = 0, profits = [1,2,3], capital = [0,1,2]",
        "output": "6"
      }
    ],
    "testcases": [
      {
        "input": "k = 2, w = 0, profits = [1,2,3], capital = [0,1,1]",
        "output": "4"
      },
      {
        "input": "k = 3, w = 0, profits = [1,2,3], capital = [0,1,2]",
        "output": "6"
      }
    ]
  },
  {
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
  },
  {
    "id": 415,
    "title": "Base 7",
    "slug": "base-7",
    "difficulty": "Easy",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Given an integer num, return a string of its base 7 representation. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "num = 100",
        "output": "\"202\""
      },
      {
        "input": "num = -7",
        "output": "\"-10\""
      }
    ],
    "testcases": [
      {
        "input": "num = 100",
        "output": "\"202\""
      },
      {
        "input": "num = -7",
        "output": "\"-10\""
      }
    ]
  },
  {
    "id": 416,
    "title": "Relative Ranks",
    "slug": "relative-ranks",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "You are given an integer array score of size n, where score[i] is the score of the ith athlete in a competition. All the scores are guaranteed to be unique. The athletes are placed based on their scores, where the 1st place athlete has the highest score, the 2nd place athlete has the 2nd highest score, and so on. The placement of each athlete determines their rank: Return an array answer of size n where answer[i] is the rank of the ith athlete. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "score = [5,4,3,2,1]",
        "output": "[\"Gold Medal\",\"Silver Medal\",\"Bronze Medal\",\"4\",\"5\"]"
      },
      {
        "input": "score = [10,3,8,9,4]",
        "output": "[\"Gold Medal\",\"5\",\"Bronze Medal\",\"Silver Medal\",\"4\"]"
      }
    ],
    "testcases": [
      {
        "input": "score = [5,4,3,2,1]",
        "output": "[\"Gold Medal\",\"Silver Medal\",\"Bronze Medal\",\"4\",\"5\"]"
      },
      {
        "input": "score = [10,3,8,9,4]",
        "output": "[\"Gold Medal\",\"5\",\"Bronze Medal\",\"Silver Medal\",\"4\"]"
      }
    ]
  },
  {
    "id": 417,
    "title": "Perfect Number",
    "slug": "perfect-number",
    "difficulty": "Easy",
    "topics": [
      "math"
    ],
    "statement": "A perfect number is a positive integer that is equal to the sum of its positive divisors, excluding the number itself. A divisor of an integer x is an integer that can divide x evenly. Given an integer n, return true if n is a perfect number, otherwise return false. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "num = 28",
        "output": "true"
      },
      {
        "input": "num = 7",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "num = 28",
        "output": "true"
      },
      {
        "input": "num = 7",
        "output": "false"
      }
    ]
  },
  {
    "id": 418,
    "title": "Most Frequent Subtree Sum",
    "slug": "most-frequent-subtree-sum",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "dfs"
    ],
    "statement": "Given the root of a binary tree, return the most frequent subtree sum. If there is a tie, return all the values with the highest frequency in any order. The subtree sum of a node is defined as the sum of all the node values formed by the subtree rooted at that node (including the node itself). Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [5,2,-3]",
        "output": "[2,-3,4]"
      },
      {
        "input": "root = [5,2,-5]",
        "output": "[2]"
      }
    ],
    "testcases": [
      {
        "input": "root = [5,2,-3]",
        "output": "[2,-3,4]"
      },
      {
        "input": "root = [5,2,-5]",
        "output": "[2]"
      }
    ]
  },
  {
    "id": 419,
    "title": "Fibonacci Number",
    "slug": "fibonacci-number",
    "difficulty": "Easy",
    "topics": [
      "math",
      "dp"
    ],
    "statement": "The Fibonacci numbers, commonly denoted F(n) form a sequence, called the Fibonacci sequence, such that each number is the sum of the two preceding ones, starting from 0 and 1. That is, Given n, calculate F(n). Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 2",
        "output": "1"
      },
      {
        "input": "n = 3",
        "output": "2"
      },
      {
        "input": "n = 4",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "n = 2",
        "output": "1"
      },
      {
        "input": "n = 3",
        "output": "2"
      },
      {
        "input": "n = 4",
        "output": "3"
      }
    ]
  },
  {
    "id": 420,
    "title": "Game Play Analysis I",
    "slug": "game-play-analysis-i",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Activity Write a solution to find the first login date for each player. Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Activity table:\n+-----------+-----------+------------+--------------+\n| player_id | device_id | event_date | games_played |\n+-----------+-----------+------------+--------------+\n| 1         | 2         | 2016-03-01 | 5            |\n| 1         | 2         | 2016-05-02 | 6            |\n| 2         | 3         | 2017-06-25 | 1            |\n| 3         | 1         | 2016-03-02 | 0            |\n| 3         | 4         | 2018-07-03 | 5            |\n+-----------+-----------+------------+--------------+",
        "output": "+-----------+-------------+\n| player_id | first_login |\n+-----------+-------------+\n| 1         | 2016-03-01  |\n| 2         | 2017-06-25  |\n| 3         | 2016-03-02  |\n+-----------+-------------+"
      }
    ],
    "testcases": [
      {
        "input": "Activity table:\n+-----------+-----------+------------+--------------+\n| player_id | device_id | event_date | games_played |\n+-----------+-----------+------------+--------------+\n| 1         | 2         | 2016-03-01 | 5            |\n| 1         | 2         | 2016-05-02 | 6            |\n| 2         | 3         | 2017-06-25 | 1            |\n| 3         | 1         | 2016-03-02 | 0            |\n| 3         | 4         | 2018-07-03 | 5            |\n+-----------+-----------+------------+--------------+",
        "output": "+-----------+-------------+\n| player_id | first_login |\n+-----------+-------------+\n| 1         | 2016-03-01  |\n| 2         | 2017-06-25  |\n| 3         | 2016-03-02  |\n+-----------+-------------+"
      }
    ]
  },
  {
    "id": 421,
    "title": "Find Bottom Left Tree Value",
    "slug": "find-bottom-left-tree-value",
    "difficulty": "Medium",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "Given the root of a binary tree, return the leftmost value in the last row of the tree. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [2,1,3]",
        "output": "1"
      },
      {
        "input": "root = [1,2,3,4,null,5,6,null,null,7]",
        "output": "7"
      }
    ],
    "testcases": [
      {
        "input": "root = [2,1,3]",
        "output": "1"
      },
      {
        "input": "root = [1,2,3,4,null,5,6,null,null,7]",
        "output": "7"
      }
    ]
  },
  {
    "id": 422,
    "title": "Freedom Trail",
    "slug": "freedom-trail",
    "difficulty": "Hard",
    "topics": [
      "strings",
      "dp",
      "dfs",
      "bfs"
    ],
    "statement": "In the video game Fallout 4, the quest \"Road to Freedom\" requires players to reach a metal dial called the \"Freedom Trail Ring\" and use the dial to spell a specific keyword to open the door. Given a string ring that represents the code engraved on the outer ring and another string key that represents the keyword that needs to be spelled, return the minimum number of steps to spell all the characters in the keyword. Initially, the first character of the ring is aligned at the \"12:00\" direction. You should spell all the characters in key one by one by rotating ring clockwise or anticlockwise to make each character of the string key aligned at the \"12:00\" direction and then by pressing the center button. At the stage of rotating the ring to spell the key character key[i]: Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "ring = \"godding\", key = \"gd\"",
        "output": "4"
      },
      {
        "input": "ring = \"godding\", key = \"godding\"",
        "output": "13"
      }
    ],
    "testcases": [
      {
        "input": "ring = \"godding\", key = \"gd\"",
        "output": "4"
      },
      {
        "input": "ring = \"godding\", key = \"godding\"",
        "output": "13"
      }
    ]
  },
  {
    "id": 423,
    "title": "Find Largest Value in Each Tree Row",
    "slug": "find-largest-value-in-each-tree-row",
    "difficulty": "Medium",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "Given the root of a binary tree, return an array of the largest value in each row of the tree (0-indexed). Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,3,2,5,3,null,9]",
        "output": "[1,3,9]"
      },
      {
        "input": "root = [1,2,3]",
        "output": "[1,3]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,3,2,5,3,null,9]",
        "output": "[1,3,9]"
      },
      {
        "input": "root = [1,2,3]",
        "output": "[1,3]"
      }
    ]
  },
  {
    "id": 424,
    "title": "Longest Palindromic Subsequence",
    "slug": "longest-palindromic-subsequence",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "Given a string s, find the longest palindromic subsequence's length in s. A subsequence is a sequence that can be derived from another sequence by deleting some or no elements without changing the order of the remaining elements. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"bbbab\"",
        "output": "4"
      },
      {
        "input": "s = \"cbbd\"",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "s = \"bbbab\"",
        "output": "4"
      },
      {
        "input": "s = \"cbbd\"",
        "output": "2"
      }
    ]
  },
  {
    "id": 425,
    "title": "Super Washing Machines",
    "slug": "super-washing-machines",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "You have n super washing machines on a line. Initially, each washing machine has some dresses or is empty. For each move, you could choose any m (1 <= m <= n) washing machines, and pass one dress of each washing machine to one of its adjacent washing machines at the same time. Given an integer array machines representing the number of dresses in each washing machine from left to right on the line, return the minimum number of moves to make all the washing machines have the same number of dresses. If it is not possible to do it, return -1. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "machines = [1,0,5]",
        "output": "3"
      },
      {
        "input": "machines = [0,3,0]",
        "output": "2"
      },
      {
        "input": "machines = [0,2,0]",
        "output": "-1"
      }
    ],
    "testcases": [
      {
        "input": "machines = [1,0,5]",
        "output": "3"
      },
      {
        "input": "machines = [0,3,0]",
        "output": "2"
      },
      {
        "input": "machines = [0,2,0]",
        "output": "-1"
      }
    ]
  },
  {
    "id": 426,
    "title": "Coin Change II",
    "slug": "coin-change-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the number of combinations that make up that amount. If that amount of money cannot be made up by any combination of the coins, return 0. You may assume that you have an infinite number of each kind of coin. The answer is guaranteed to fit into a signed 32-bit integer. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "amount = 5, coins = [1,2,5]",
        "output": "4"
      },
      {
        "input": "amount = 3, coins = [2]",
        "output": "0"
      },
      {
        "input": "amount = 10, coins = [10]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "amount = 5, coins = [1,2,5]",
        "output": "4"
      },
      {
        "input": "amount = 3, coins = [2]",
        "output": "0"
      },
      {
        "input": "amount = 10, coins = [10]",
        "output": "1"
      }
    ]
  },
  {
    "id": 427,
    "title": "Random Flip Matrix",
    "slug": "random-flip-matrix",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "math"
    ],
    "statement": "There is an m x n binary grid matrix with all the values set 0 initially. Design an algorithm to randomly pick an index (i, j) where matrix[i][j] == 0 and flips it to 1. All the indices (i, j) where matrix[i][j] == 0 should be equally likely to be returned. Optimize your algorithm to minimize the number of calls made to the built-in random function of your language and optimize the time and space complexity. Implement the Solution class: Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 428,
    "title": "Detect Capital",
    "slug": "detect-capital",
    "difficulty": "Easy",
    "topics": [
      "strings"
    ],
    "statement": "We define the usage of capitals in a word to be right when one of the following cases holds: Given a string word, return true if the usage of capitals in it is right. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "word = \"USA\"",
        "output": "true"
      },
      {
        "input": "word = \"FlaG\"",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "word = \"USA\"",
        "output": "true"
      },
      {
        "input": "word = \"FlaG\"",
        "output": "false"
      }
    ]
  },
  {
    "id": 429,
    "title": "Longest Uncommon Subsequence I",
    "slug": "longest-uncommon-subsequence-i",
    "difficulty": "Easy",
    "topics": [
      "strings"
    ],
    "statement": "Given two strings a and b, return the length of the longest uncommon subsequence between a and b. If no such uncommon subsequence exists, return -1. An uncommon subsequence between two strings is a string that is a subsequence of exactly one of them. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "a = \"aba\", b = \"cdc\"",
        "output": "3"
      },
      {
        "input": "a = \"aaa\", b = \"bbb\"",
        "output": "3"
      },
      {
        "input": "a = \"aaa\", b = \"aaa\"",
        "output": "-1"
      }
    ],
    "testcases": [
      {
        "input": "a = \"aba\", b = \"cdc\"",
        "output": "3"
      },
      {
        "input": "a = \"aaa\", b = \"bbb\"",
        "output": "3"
      },
      {
        "input": "a = \"aaa\", b = \"aaa\"",
        "output": "-1"
      }
    ]
  },
  {
    "id": 430,
    "title": "Longest Uncommon Subsequence II",
    "slug": "longest-uncommon-subsequence-ii",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash",
      "strings"
    ],
    "statement": "Given an array of strings strs, return the length of the longest uncommon subsequence between them. If the longest uncommon subsequence does not exist, return -1. An uncommon subsequence between an array of strings is a string that is a subsequence of one string but not the others. A subsequence of a string s is a string that can be obtained after deleting any number of characters from s. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "strs = [\"aba\",\"cdc\",\"eae\"]",
        "output": "3"
      },
      {
        "input": "strs = [\"aaa\",\"aaa\",\"aa\"]",
        "output": "-1"
      }
    ],
    "testcases": [
      {
        "input": "strs = [\"aba\",\"cdc\",\"eae\"]",
        "output": "3"
      },
      {
        "input": "strs = [\"aaa\",\"aaa\",\"aa\"]",
        "output": "-1"
      }
    ]
  },
  {
    "id": 431,
    "title": "Continuous Subarray Sum",
    "slug": "continuous-subarray-sum",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash",
      "math"
    ],
    "statement": "Given an integer array nums and an integer k, return true if nums has a good subarray or false otherwise. A good subarray is a subarray where: Note that: Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [23,2,4,6,7], k = 6",
        "output": "true"
      },
      {
        "input": "nums = [23,2,6,4,7], k = 6",
        "output": "true"
      },
      {
        "input": "nums = [23,2,6,4,7], k = 13",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "nums = [23,2,4,6,7], k = 6",
        "output": "true"
      },
      {
        "input": "nums = [23,2,6,4,7], k = 6",
        "output": "true"
      },
      {
        "input": "nums = [23,2,6,4,7], k = 13",
        "output": "false"
      }
    ]
  },
  {
    "id": 432,
    "title": "Longest Word in Dictionary through Deleting",
    "slug": "longest-word-in-dictionary-through-deleting",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "strings"
    ],
    "statement": "Given a string s and a string array dictionary, return the longest string in the dictionary that can be formed by deleting some of the given string characters. If there is more than one possible result, return the longest word with the smallest lexicographical order. If there is no possible result, return the empty string. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"abpcplea\", dictionary = [\"ale\",\"apple\",\"monkey\",\"plea\"]",
        "output": "\"apple\""
      },
      {
        "input": "s = \"abpcplea\", dictionary = [\"a\",\"b\",\"c\"]",
        "output": "\"a\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"abpcplea\", dictionary = [\"ale\",\"apple\",\"monkey\",\"plea\"]",
        "output": "\"apple\""
      },
      {
        "input": "s = \"abpcplea\", dictionary = [\"a\",\"b\",\"c\"]",
        "output": "\"a\""
      }
    ]
  },
  {
    "id": 433,
    "title": "Contiguous Array",
    "slug": "contiguous-array",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given a binary array nums, return the maximum length of a contiguous subarray with an equal number of 0 and 1. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [0,1]",
        "output": "2"
      },
      {
        "input": "nums = [0,1,0]",
        "output": "2"
      },
      {
        "input": "nums = [0,1,1,1,1,1,0,0,0]",
        "output": "6"
      }
    ],
    "testcases": [
      {
        "input": "nums = [0,1]",
        "output": "2"
      },
      {
        "input": "nums = [0,1,0]",
        "output": "2"
      },
      {
        "input": "nums = [0,1,1,1,1,1,0,0,0]",
        "output": "6"
      }
    ]
  },
  {
    "id": 434,
    "title": "Beautiful Arrangement",
    "slug": "beautiful-arrangement",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "Suppose you have n integers labeled 1 through n. A permutation of those n integers perm (1-indexed) is considered a beautiful arrangement if for every i (1 <= i <= n), either of the following is true: Given an integer n, return the number of the beautiful arrangements that you can construct. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 2",
        "output": "2"
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "n = 2",
        "output": "2"
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ]
  },
  {
    "id": 435,
    "title": "Random Pick with Weight",
    "slug": "random-pick-with-weight",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math"
    ],
    "statement": "You are given a 0-indexed array of positive integers w where w[i] describes the weight of the ith index. You need to implement the function pickIndex(), which randomly picks an index in the range [0, w.length - 1] (inclusive) and returns it. The probability of picking an index i is w[i] / sum(w). Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  },
  {
    "id": 436,
    "title": "Minesweeper",
    "slug": "minesweeper",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dfs",
      "bfs"
    ],
    "statement": "Let's play the minesweeper game (Wikipedia, online game)! You are given an m x n char matrix board representing the game board where: You are also given an integer array click where click = [clickr, clickc] represents the next click position among all the unrevealed squares ('M' or 'E'). Return the board after revealing this position according to the following rules: Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "board = [[\"E\",\"E\",\"E\",\"E\",\"E\"],[\"E\",\"E\",\"M\",\"E\",\"E\"],[\"E\",\"E\",\"E\",\"E\",\"E\"],[\"E\",\"E\",\"E\",\"E\",\"E\"]], click = [3,0]",
        "output": "[[\"B\",\"1\",\"E\",\"1\",\"B\"],[\"B\",\"1\",\"M\",\"1\",\"B\"],[\"B\",\"1\",\"1\",\"1\",\"B\"],[\"B\",\"B\",\"B\",\"B\",\"B\"]]"
      },
      {
        "input": "board = [[\"B\",\"1\",\"E\",\"1\",\"B\"],[\"B\",\"1\",\"M\",\"1\",\"B\"],[\"B\",\"1\",\"1\",\"1\",\"B\"],[\"B\",\"B\",\"B\",\"B\",\"B\"]], click = [1,2]",
        "output": "[[\"B\",\"1\",\"E\",\"1\",\"B\"],[\"B\",\"1\",\"X\",\"1\",\"B\"],[\"B\",\"1\",\"1\",\"1\",\"B\"],[\"B\",\"B\",\"B\",\"B\",\"B\"]]"
      }
    ],
    "testcases": [
      {
        "input": "board = [[\"E\",\"E\",\"E\",\"E\",\"E\"],[\"E\",\"E\",\"M\",\"E\",\"E\"],[\"E\",\"E\",\"E\",\"E\",\"E\"],[\"E\",\"E\",\"E\",\"E\",\"E\"]], click = [3,0]",
        "output": "[[\"B\",\"1\",\"E\",\"1\",\"B\"],[\"B\",\"1\",\"M\",\"1\",\"B\"],[\"B\",\"1\",\"1\",\"1\",\"B\"],[\"B\",\"B\",\"B\",\"B\",\"B\"]]"
      },
      {
        "input": "board = [[\"B\",\"1\",\"E\",\"1\",\"B\"],[\"B\",\"1\",\"M\",\"1\",\"B\"],[\"B\",\"1\",\"1\",\"1\",\"B\"],[\"B\",\"B\",\"B\",\"B\",\"B\"]], click = [1,2]",
        "output": "[[\"B\",\"1\",\"E\",\"1\",\"B\"],[\"B\",\"1\",\"X\",\"1\",\"B\"],[\"B\",\"1\",\"1\",\"1\",\"B\"],[\"B\",\"B\",\"B\",\"B\",\"B\"]]"
      }
    ]
  },
  {
    "id": 437,
    "title": "Minimum Absolute Difference in BST",
    "slug": "minimum-absolute-difference-in-bst",
    "difficulty": "Easy",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "Given the root of a Binary Search Tree (BST), return the minimum absolute difference between the values of any two different nodes in the tree. Example 1: Example 2: Constraints: Note: This question is the same as 783: https://leetcode.com/problems/minimum-distance-between-bst-nodes/",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [4,2,6,1,3]",
        "output": "1"
      },
      {
        "input": "root = [1,0,48,null,null,12,49]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "root = [4,2,6,1,3]",
        "output": "1"
      },
      {
        "input": "root = [1,0,48,null,null,12,49]",
        "output": "1"
      }
    ]
  },
  {
    "id": 438,
    "title": "K-diff Pairs in an Array",
    "slug": "k-diff-pairs-in-an-array",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an array of integers nums and an integer k, return the number of unique k-diff pairs in the array. A k-diff pair is an integer pair (nums[i], nums[j]), where the following are true: Notice that |val| denotes the absolute value of val. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [3,1,4,1,5], k = 2",
        "output": "2"
      },
      {
        "input": "nums = [1,2,3,4,5], k = 1",
        "output": "4"
      },
      {
        "input": "nums = [1,3,1,5,4], k = 0",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "nums = [3,1,4,1,5], k = 2",
        "output": "2"
      },
      {
        "input": "nums = [1,2,3,4,5], k = 1",
        "output": "4"
      },
      {
        "input": "nums = [1,3,1,5,4], k = 0",
        "output": "1"
      }
    ]
  },
  {
    "id": 439,
    "title": "Encode and Decode TinyURL",
    "slug": "encode-and-decode-tinyurl",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "TinyURL is a URL shortening service where you enter a URL such as https://leetcode.com/problems/design-tinyurl and it returns a short URL such as http://tinyurl.com/4e9iAk. Design a class to encode a URL and decode a tiny URL. There is no restriction on how your encode/decode algorithm should work. You just need to ensure that a URL can be encoded to a tiny URL and the tiny URL can be decoded to the original URL. Implement the Solution class: Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "url = \"https://leetcode.com/problems/design-tinyurl\"",
        "output": "\"https://leetcode.com/problems/design-tinyurl\""
      }
    ],
    "testcases": [
      {
        "input": "url = \"https://leetcode.com/problems/design-tinyurl\"",
        "output": "\"https://leetcode.com/problems/design-tinyurl\""
      }
    ]
  },
  {
    "id": 440,
    "title": "Complex Number Multiplication",
    "slug": "complex-number-multiplication",
    "difficulty": "Medium",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "A complex number can be represented as a string on the form \"real+imaginaryi\" where: Given two complex numbers num1 and num2 as strings, return a string of the complex number that represents their multiplications. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "num1 = \"1+1i\", num2 = \"1+1i\"",
        "output": "\"0+2i\""
      },
      {
        "input": "num1 = \"1+-1i\", num2 = \"1+-1i\"",
        "output": "\"0+-2i\""
      }
    ],
    "testcases": [
      {
        "input": "num1 = \"1+1i\", num2 = \"1+1i\"",
        "output": "\"0+2i\""
      },
      {
        "input": "num1 = \"1+-1i\", num2 = \"1+-1i\"",
        "output": "\"0+-2i\""
      }
    ]
  },
  {
    "id": 441,
    "title": "Convert BST to Greater Tree",
    "slug": "convert-bst-to-greater-tree",
    "difficulty": "Medium",
    "topics": [
      "dfs"
    ],
    "statement": "Given the root of a Binary Search Tree (BST), convert it to a Greater Tree such that every key of the original BST is changed to the original key plus the sum of all keys greater than the original key in BST. As a reminder, a binary search tree is a tree that satisfies these constraints: Example 1: Example 2: Constraints: Note: This question is the same as 1038: https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [4,1,6,0,2,5,7,null,null,null,3,null,null,null,8]",
        "output": "[30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]"
      },
      {
        "input": "root = [0,null,1]",
        "output": "[1,null,1]"
      }
    ],
    "testcases": [
      {
        "input": "root = [4,1,6,0,2,5,7,null,null,null,3,null,null,null,8]",
        "output": "[30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]"
      },
      {
        "input": "root = [0,null,1]",
        "output": "[1,null,1]"
      }
    ]
  },
  {
    "id": 442,
    "title": "Minimum Time Difference",
    "slug": "minimum-time-difference",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math",
      "strings"
    ],
    "statement": "Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "timePoints = [\"23:59\",\"00:00\"]",
        "output": "1"
      },
      {
        "input": "timePoints = [\"00:00\",\"23:59\",\"00:00\"]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "timePoints = [\"23:59\",\"00:00\"]",
        "output": "1"
      },
      {
        "input": "timePoints = [\"00:00\",\"23:59\",\"00:00\"]",
        "output": "0"
      }
    ]
  },
  {
    "id": 443,
    "title": "Single Element in a Sorted Array",
    "slug": "single-element-in-a-sorted-array",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "You are given a sorted array consisting of only integers where every element appears exactly twice, except for one element which appears exactly once. Return the single element that appears only once. Your solution must run in O(log n) time and O(1) space. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,1,2,3,3,4,4,8,8]",
        "output": "2"
      },
      {
        "input": "nums = [3,3,7,7,10,11,11]",
        "output": "10"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,1,2,3,3,4,4,8,8]",
        "output": "2"
      },
      {
        "input": "nums = [3,3,7,7,10,11,11]",
        "output": "10"
      }
    ]
  },
  {
    "id": 444,
    "title": "Reverse String II",
    "slug": "reverse-string-ii",
    "difficulty": "Easy",
    "topics": [
      "strings"
    ],
    "statement": "Given a string s and an integer k, reverse the first k characters for every 2k characters counting from the start of the string. If there are fewer than k characters left, reverse all of them. If there are less than 2k but greater than or equal to k characters, then reverse the first k characters and leave the other as original. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"abcdefg\", k = 2",
        "output": "\"bacdfeg\""
      },
      {
        "input": "s = \"abcd\", k = 2",
        "output": "\"bacd\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"abcdefg\", k = 2",
        "output": "\"bacdfeg\""
      },
      {
        "input": "s = \"abcd\", k = 2",
        "output": "\"bacd\""
      }
    ]
  },
  {
    "id": 445,
    "title": "01 Matrix",
    "slug": "01-matrix",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dp",
      "bfs"
    ],
    "statement": "Given an m x n binary matrix mat, return the distance of the nearest 0 for each cell. The distance between two cells sharing a common edge is 1. Example 1: Example 2: Constraints: Note: This question is the same as 1765: https://leetcode.com/problems/map-of-highest-peak/",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "mat = [[0,0,0],[0,1,0],[0,0,0]]",
        "output": "[[0,0,0],[0,1,0],[0,0,0]]"
      },
      {
        "input": "mat = [[0,0,0],[0,1,0],[1,1,1]]",
        "output": "[[0,0,0],[0,1,0],[1,2,1]]"
      }
    ],
    "testcases": [
      {
        "input": "mat = [[0,0,0],[0,1,0],[0,0,0]]",
        "output": "[[0,0,0],[0,1,0],[0,0,0]]"
      },
      {
        "input": "mat = [[0,0,0],[0,1,0],[1,1,1]]",
        "output": "[[0,0,0],[0,1,0],[1,2,1]]"
      }
    ]
  },
  {
    "id": 446,
    "title": "Diameter of Binary Tree",
    "slug": "diameter-of-binary-tree",
    "difficulty": "Easy",
    "topics": [
      "dfs"
    ],
    "statement": "Given the root of a binary tree, return the length of the diameter of the tree. The diameter of a binary tree is the length of the longest path between any two nodes in a tree. This path may or may not pass through the root. The length of a path between two nodes is represented by the number of edges between them. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,2,3,4,5]",
        "output": "3"
      },
      {
        "input": "root = [1,2]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,2,3,4,5]",
        "output": "3"
      },
      {
        "input": "root = [1,2]",
        "output": "1"
      }
    ]
  },
  {
    "id": 447,
    "title": "Remove Boxes",
    "slug": "remove-boxes",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "dp"
    ],
    "statement": "You are given several boxes with different colors represented by different positive numbers. You may experience several rounds to remove boxes until there is no box left. Each time you can choose some continuous boxes with the same color (i.e., composed of k boxes, k >= 1), remove them and get k * k points. Return the maximum points you can get. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "boxes = [1,3,2,2,2,3,4,3,1]",
        "output": "23"
      },
      {
        "input": "boxes = [1,1,1]",
        "output": "9"
      },
      {
        "input": "boxes = [1]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "boxes = [1,3,2,2,2,3,4,3,1]",
        "output": "23"
      },
      {
        "input": "boxes = [1,1,1]",
        "output": "9"
      },
      {
        "input": "boxes = [1]",
        "output": "1"
      }
    ]
  },
  {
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
  },
  {
    "id": 449,
    "title": "Game Play Analysis IV",
    "slug": "game-play-analysis-iv",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Activity Write a solution to report the fraction of players that logged in again on the day after the day they first logged in, rounded to 2 decimal places. In other words, you need to determine the number of players who logged in on the day immediately following their initial login, and divide it by the number of total players. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Activity table:\n+-----------+-----------+------------+--------------+\n| player_id | device_id | event_date | games_played |\n+-----------+-----------+------------+--------------+\n| 1         | 2         | 2016-03-01 | 5            |\n| 1         | 2         | 2016-03-02 | 6            |\n| 2         | 3         | 2017-06-25 | 1            |\n| 3         | 1         | 2016-03-02 | 0            |\n| 3         | 4         | 2018-07-03 | 5            |\n+-----------+-----------+------------+--------------+",
        "output": "+-----------+\n| fraction  |\n+-----------+\n| 0.33      |\n+-----------+"
      }
    ],
    "testcases": [
      {
        "input": "Activity table:\n+-----------+-----------+------------+--------------+\n| player_id | device_id | event_date | games_played |\n+-----------+-----------+------------+--------------+\n| 1         | 2         | 2016-03-01 | 5            |\n| 1         | 2         | 2016-03-02 | 6            |\n| 2         | 3         | 2017-06-25 | 1            |\n| 3         | 1         | 2016-03-02 | 0            |\n| 3         | 4         | 2018-07-03 | 5            |\n+-----------+-----------+------------+--------------+",
        "output": "+-----------+\n| fraction  |\n+-----------+\n| 0.33      |\n+-----------+"
      }
    ]
  },
  {
    "id": 450,
    "title": "Student Attendance Record I",
    "slug": "student-attendance-record-i",
    "difficulty": "Easy",
    "topics": [
      "strings"
    ],
    "statement": "You are given a string s representing an attendance record for a student where each character signifies whether the student was absent, late, or present on that day. The record only contains the following three characters: The student is eligible for an attendance award if they meet both of the following criteria: Return true if the student is eligible for an attendance award, or false otherwise. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"PPALLP\"",
        "output": "true"
      },
      {
        "input": "s = \"PPALLL\"",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "s = \"PPALLP\"",
        "output": "true"
      },
      {
        "input": "s = \"PPALLL\"",
        "output": "false"
      }
    ]
  },
  {
    "id": 451,
    "title": "Student Attendance Record II",
    "slug": "student-attendance-record-ii",
    "difficulty": "Hard",
    "topics": [
      "dp"
    ],
    "statement": "An attendance record for a student can be represented as a string where each character signifies whether the student was absent, late, or present on that day. The record only contains the following three characters: Any student is eligible for an attendance award if they meet both of the following criteria: Given an integer n, return the number of possible attendance records of length n that make a student eligible for an attendance award. The answer may be very large, so return it modulo 109 + 7. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 2",
        "output": "8"
      },
      {
        "input": "n = 1",
        "output": "3"
      },
      {
        "input": "n = 10101",
        "output": "183236316"
      }
    ],
    "testcases": [
      {
        "input": "n = 2",
        "output": "8"
      },
      {
        "input": "n = 1",
        "output": "3"
      },
      {
        "input": "n = 10101",
        "output": "183236316"
      }
    ]
  },
  {
    "id": 452,
    "title": "Optimal Division",
    "slug": "optimal-division",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "math",
      "dp"
    ],
    "statement": "You are given an integer array nums. The adjacent integers in nums will perform the float division. However, you can add any number of parenthesis at any position to change the priority of operations. You want to add these parentheses such the value of the expression after the evaluation is maximum. Return the corresponding expression that has the maximum value in string format. Note: your expression should not contain redundant parenthesis. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1000,100,10,2]",
        "output": "\"1000/(100/10/2)\""
      },
      {
        "input": "nums = [2,3,4]",
        "output": "\"2/(3/4)\""
      }
    ],
    "testcases": [
      {
        "input": "nums = [1000,100,10,2]",
        "output": "\"1000/(100/10/2)\""
      },
      {
        "input": "nums = [2,3,4]",
        "output": "\"2/(3/4)\""
      }
    ]
  },
  {
    "id": 453,
    "title": "Brick Wall",
    "slug": "brick-wall",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "There is a rectangular brick wall in front of you with n rows of bricks. The ith row has some number of bricks each of the same height (i.e., one unit) but they can be of different widths. The total width of each row is the same. Draw a vertical line from the top to the bottom and cross the least bricks. If your line goes through the edge of a brick, then the brick is not considered as crossed. You cannot draw a line just along one of the two vertical edges of the wall, in which case the line will obviously cross no bricks. Given the 2D array wall that contains the information about the wall, return the minimum number of crossed bricks after drawing such a vertical line. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "wall = [[1,2,2,1],[3,1,2],[1,3,2],[2,4],[3,1,2],[1,3,1,1]]",
        "output": "2"
      },
      {
        "input": "wall = [[1],[1],[1]]",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "wall = [[1,2,2,1],[3,1,2],[1,3,2],[2,4],[3,1,2],[1,3,1,1]]",
        "output": "2"
      },
      {
        "input": "wall = [[1],[1],[1]]",
        "output": "3"
      }
    ]
  },
  {
    "id": 454,
    "title": "Next Greater Element III",
    "slug": "next-greater-element-iii",
    "difficulty": "Medium",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Given a positive integer n, find the smallest integer which has exactly the same digits existing in the integer n and is greater in value than n. If no such positive integer exists, return -1. Note that the returned integer should fit in 32-bit integer, if there is a valid answer but it does not fit in 32-bit integer, return -1. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 12",
        "output": "21"
      },
      {
        "input": "n = 21",
        "output": "-1"
      }
    ],
    "testcases": [
      {
        "input": "n = 12",
        "output": "21"
      },
      {
        "input": "n = 21",
        "output": "-1"
      }
    ]
  },
  {
    "id": 455,
    "title": "Reverse Words in a String III",
    "slug": "reverse-words-in-a-string-iii",
    "difficulty": "Easy",
    "topics": [
      "strings"
    ],
    "statement": "Given a string s, reverse the order of characters in each word within a sentence while still preserving whitespace and initial word order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s = \"Let's take LeetCode contest\"",
        "output": "\"s'teL ekat edoCteeL tsetnoc\""
      },
      {
        "input": "s = \"Mr Ding\"",
        "output": "\"rM gniD\""
      }
    ],
    "testcases": [
      {
        "input": "s = \"Let's take LeetCode contest\"",
        "output": "\"s'teL ekat edoCteeL tsetnoc\""
      },
      {
        "input": "s = \"Mr Ding\"",
        "output": "\"rM gniD\""
      }
    ]
  },
  {
    "id": 456,
    "title": "Logical OR of Two Binary Grids Represented as Quad-Trees",
    "slug": "logical-or-of-two-binary-grids-represented-as-quad-trees",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "A Binary Matrix is a matrix in which all the elements are either 0 or 1. Given quadTree1 and quadTree2. quadTree1 represents a n * n binary matrix and quadTree2 represents another n * n binary matrix. Return a Quad-Tree representing the n * n binary matrix which is the result of logical bitwise OR of the two binary matrixes represented by quadTree1 and quadTree2. Notice that you can assign the value of a node to True or False when isLeaf is False, and both are accepted in the answer. A Quad-Tree is a tree data structure in which each internal node has exactly four children. Besides, each node has two attributes: We can construct a Quad-Tree from a two-dimensional area using the following steps: If you want to know more about the Quad-Tree, you can refer to the wiki. Quad-Tree format: The input/output represents the serialized format of a Quad-Tree using level order traversal, where null signifies a path terminator where no node exists below. It is very similar to the serialization of the binary tree. The only difference is that the node is represented as a list [isLeaf, val]. If the value of isLeaf or val is True we represent it as 1 in the list [isLeaf, val] and if the value of isLeaf or val is False we represent it as 0. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "quadTree1 = [[0,1],[1,1],[1,1],[1,0],[1,0]]\n, quadTree2 = [[0,1],[1,1],[0,1],[1,1],[1,0],null,null,null,null,[1,0],[1,0],[1,1],[1,1]]",
        "output": "[[0,0],[1,1],[1,1],[1,1],[1,0]]"
      },
      {
        "input": "quadTree1 = [[1,0]], quadTree2 = [[1,0]]",
        "output": "[[1,0]]"
      }
    ],
    "testcases": [
      {
        "input": "quadTree1 = [[0,1],[1,1],[1,1],[1,0],[1,0]]\n, quadTree2 = [[0,1],[1,1],[0,1],[1,1],[1,0],null,null,null,null,[1,0],[1,0],[1,1],[1,1]]",
        "output": "[[0,0],[1,1],[1,1],[1,1],[1,0]]"
      },
      {
        "input": "quadTree1 = [[1,0]], quadTree2 = [[1,0]]",
        "output": "[[1,0]]"
      }
    ]
  },
  {
    "id": 457,
    "title": "Maximum Depth of N-ary Tree",
    "slug": "maximum-depth-of-n-ary-tree",
    "difficulty": "Easy",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "Given a n-ary tree, find its maximum depth. The maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node. Nary-Tree input serialization is represented in their level order traversal, each group of children is separated by the null value (See examples). Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,null,3,2,4,null,5,6]",
        "output": "3"
      },
      {
        "input": "root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]",
        "output": "5"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,null,3,2,4,null,5,6]",
        "output": "3"
      },
      {
        "input": "root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]",
        "output": "5"
      }
    ]
  },
  {
    "id": 458,
    "title": "Subarray Sum Equals K",
    "slug": "subarray-sum-equals-k",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k. A subarray is a contiguous non-empty sequence of elements within an array. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,1,1], k = 2",
        "output": "2"
      },
      {
        "input": "nums = [1,2,3], k = 3",
        "output": "2"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,1,1], k = 2",
        "output": "2"
      },
      {
        "input": "nums = [1,2,3], k = 3",
        "output": "2"
      }
    ]
  },
  {
    "id": 459,
    "title": "Array Partition",
    "slug": "array-partition",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "Given an integer array nums of 2n integers, group these integers into n pairs (a1, b1), (a2, b2), ..., (an, bn) such that the sum of min(ai, bi) for all i is maximized. Return the maximized sum. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,4,3,2]",
        "output": "4"
      },
      {
        "input": "nums = [6,2,6,5,1,2]",
        "output": "9"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,4,3,2]",
        "output": "4"
      },
      {
        "input": "nums = [6,2,6,5,1,2]",
        "output": "9"
      }
    ]
  },
  {
    "id": 460,
    "title": "Binary Tree Tilt",
    "slug": "binary-tree-tilt",
    "difficulty": "Easy",
    "topics": [
      "dfs"
    ],
    "statement": "Given the root of a binary tree, return the sum of every tree node's tilt. The tilt of a tree node is the absolute difference between the sum of all left subtree node values and all right subtree node values. If a node does not have a left child, then the sum of the left subtree node values is treated as 0. The rule is similar if the node does not have a right child. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,2,3]",
        "output": "1"
      },
      {
        "input": "root = [4,2,9,3,5,null,7]",
        "output": "15"
      },
      {
        "input": "root = [21,7,14,1,1,2,2,3,3]",
        "output": "9"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,2,3]",
        "output": "1"
      },
      {
        "input": "root = [4,2,9,3,5,null,7]",
        "output": "15"
      },
      {
        "input": "root = [21,7,14,1,1,2,2,3,3]",
        "output": "9"
      }
    ]
  },
  {
    "id": 461,
    "title": "Find the Closest Palindrome",
    "slug": "find-the-closest-palindrome",
    "difficulty": "Hard",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Given a string n representing an integer, return the closest integer (not including itself), which is a palindrome. If there is a tie, return the smaller one. The closest is defined as the absolute difference minimized between two integers. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = \"123\"",
        "output": "\"121\""
      },
      {
        "input": "n = \"1\"",
        "output": "\"0\""
      }
    ],
    "testcases": [
      {
        "input": "n = \"123\"",
        "output": "\"121\""
      },
      {
        "input": "n = \"1\"",
        "output": "\"0\""
      }
    ]
  },
  {
    "id": 462,
    "title": "Array Nesting",
    "slug": "array-nesting",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "dfs"
    ],
    "statement": "You are given an integer array nums of length n where nums is a permutation of the numbers in the range [0, n - 1]. You should build a set s[k] = {nums[k], nums[nums[k]], nums[nums[nums[k]]], ... } subjected to the following rule: Return the longest length of a set s[k]. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [5,4,0,3,1,6,2]",
        "output": "4"
      },
      {
        "input": "nums = [0,1,2]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "nums = [5,4,0,3,1,6,2]",
        "output": "4"
      },
      {
        "input": "nums = [0,1,2]",
        "output": "1"
      }
    ]
  },
  {
    "id": 463,
    "title": "Reshape the Matrix",
    "slug": "reshape-the-matrix",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "In MATLAB, there is a handy function called reshape which can reshape an m x n matrix into a new one with a different size r x c keeping its original data. You are given an m x n matrix mat and two integers r and c representing the number of rows and the number of columns of the wanted reshaped matrix. The reshaped matrix should be filled with all the elements of the original matrix in the same row-traversing order as they were. If the reshape operation with given parameters is possible and legal, output the new reshaped matrix; Otherwise, output the original matrix. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "mat = [[1,2],[3,4]], r = 1, c = 4",
        "output": "[[1,2,3,4]]"
      },
      {
        "input": "mat = [[1,2],[3,4]], r = 2, c = 4",
        "output": "[[1,2],[3,4]]"
      }
    ],
    "testcases": [
      {
        "input": "mat = [[1,2],[3,4]], r = 1, c = 4",
        "output": "[[1,2,3,4]]"
      },
      {
        "input": "mat = [[1,2],[3,4]], r = 2, c = 4",
        "output": "[[1,2],[3,4]]"
      }
    ]
  },
  {
    "id": 464,
    "title": "Permutation in String",
    "slug": "permutation-in-string",
    "difficulty": "Medium",
    "topics": [
      "hash",
      "strings"
    ],
    "statement": "Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise. In other words, return true if one of s1's permutations is the substring of s2. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "s1 = \"ab\", s2 = \"eidbaooo\"",
        "output": "true"
      },
      {
        "input": "s1 = \"ab\", s2 = \"eidboaoo\"",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "s1 = \"ab\", s2 = \"eidbaooo\"",
        "output": "true"
      },
      {
        "input": "s1 = \"ab\", s2 = \"eidboaoo\"",
        "output": "false"
      }
    ]
  },
  {
    "id": 465,
    "title": "Managers with at Least 5 Direct Reports",
    "slug": "managers-with-at-least-5-direct-reports",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Employee Write a solution to find managers with at least five direct reports. Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Employee table:\n+-----+-------+------------+-----------+\n| id  | name  | department | managerId |\n+-----+-------+------------+-----------+\n| 101 | John  | A          | null      |\n| 102 | Dan   | A          | 101       |\n| 103 | James | A          | 101       |\n| 104 | Amy   | A          | 101       |\n| 105 | Anne  | A          | 101       |\n| 106 | Ron   | B          | 101       |\n+-----+-------+------------+-----------+",
        "output": "+------+\n| name |\n+------+\n| John |\n+------+"
      }
    ],
    "testcases": [
      {
        "input": "Employee table:\n+-----+-------+------------+-----------+\n| id  | name  | department | managerId |\n+-----+-------+------------+-----------+\n| 101 | John  | A          | null      |\n| 102 | Dan   | A          | 101       |\n| 103 | James | A          | 101       |\n| 104 | Amy   | A          | 101       |\n| 105 | Anne  | A          | 101       |\n| 106 | Ron   | B          | 101       |\n+-----+-------+------------+-----------+",
        "output": "+------+\n| name |\n+------+\n| John |\n+------+"
      }
    ]
  },
  {
    "id": 466,
    "title": "Subtree of Another Tree",
    "slug": "subtree-of-another-tree",
    "difficulty": "Easy",
    "topics": [
      "dfs",
      "strings",
      "hash"
    ],
    "statement": "Given the roots of two binary trees root and subRoot, return true if there is a subtree of root with the same structure and node values of subRoot and false otherwise. A subtree of a binary tree tree is a tree that consists of a node in tree and all of this node's descendants. The tree tree could also be considered as a subtree of itself. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [3,4,5,1,2], subRoot = [4,1,2]",
        "output": "true"
      },
      {
        "input": "root = [3,4,5,1,2,null,null,null,null,0], subRoot = [4,1,2]",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "root = [3,4,5,1,2], subRoot = [4,1,2]",
        "output": "true"
      },
      {
        "input": "root = [3,4,5,1,2,null,null,null,null,0], subRoot = [4,1,2]",
        "output": "false"
      }
    ]
  },
  {
    "id": 467,
    "title": "Distribute Candies",
    "slug": "distribute-candies",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "Alice has n candies, where the ith candy is of type candyType[i]. Alice noticed that she started to gain weight, so she visited a doctor. The doctor advised Alice to only eat n / 2 of the candies she has (n is always even). Alice likes her candies very much, and she wants to eat the maximum number of different types of candies while still following the doctor's advice. Given the integer array candyType of length n, return the maximum number of different types of candies she can eat if she only eats n / 2 of them. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "candyType = [1,1,2,2,3,3]",
        "output": "3"
      },
      {
        "input": "candyType = [1,1,2,3]",
        "output": "2"
      },
      {
        "input": "candyType = [6,6,6,6]",
        "output": "1"
      }
    ],
    "testcases": [
      {
        "input": "candyType = [1,1,2,2,3,3]",
        "output": "3"
      },
      {
        "input": "candyType = [1,1,2,3]",
        "output": "2"
      },
      {
        "input": "candyType = [6,6,6,6]",
        "output": "1"
      }
    ]
  },
  {
    "id": 468,
    "title": "Out of Boundary Paths",
    "slug": "out-of-boundary-paths",
    "difficulty": "Medium",
    "topics": [
      "dp"
    ],
    "statement": "There is an m x n grid with a ball. The ball is initially at the position [startRow, startColumn]. You are allowed to move the ball to one of the four adjacent cells in the grid (possibly out of the grid crossing the grid boundary). You can apply at most maxMove moves to the ball. Given the five integers m, n, maxMove, startRow, startColumn, return the number of paths to move the ball out of the grid boundary. Since the answer can be very large, return it modulo 109 + 7. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "m = 2, n = 2, maxMove = 2, startRow = 0, startColumn = 0",
        "output": "6"
      },
      {
        "input": "m = 1, n = 3, maxMove = 3, startRow = 0, startColumn = 1",
        "output": "12"
      }
    ],
    "testcases": [
      {
        "input": "m = 2, n = 2, maxMove = 2, startRow = 0, startColumn = 0",
        "output": "6"
      },
      {
        "input": "m = 1, n = 3, maxMove = 3, startRow = 0, startColumn = 1",
        "output": "12"
      }
    ]
  },
  {
    "id": 469,
    "title": "Employee Bonus",
    "slug": "employee-bonus",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Employee Table: Bonus Write a solution to report the name and bonus amount of each employee with a bonus less than 1000. Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Employee table:\n+-------+--------+------------+--------+\n| empId | name   | supervisor | salary |\n+-------+--------+------------+--------+\n| 3     | Brad   | null       | 4000   |\n| 1     | John   | 3          | 1000   |\n| 2     | Dan    | 3          | 2000   |\n| 4     | Thomas | 3          | 4000   |\n+-------+--------+------------+--------+\nBonus table:\n+-------+-------+\n| empId | bonus |\n+-------+-------+\n| 2     | 500   |\n| 4     | 2000  |\n+-------+-------+",
        "output": "+------+-------+\n| name | bonus |\n+------+-------+\n| Brad | null  |\n| John | null  |\n| Dan  | 500   |\n+------+-------+"
      }
    ],
    "testcases": [
      {
        "input": "Employee table:\n+-------+--------+------------+--------+\n| empId | name   | supervisor | salary |\n+-------+--------+------------+--------+\n| 3     | Brad   | null       | 4000   |\n| 1     | John   | 3          | 1000   |\n| 2     | Dan    | 3          | 2000   |\n| 4     | Thomas | 3          | 4000   |\n+-------+--------+------------+--------+\nBonus table:\n+-------+-------+\n| empId | bonus |\n+-------+-------+\n| 2     | 500   |\n| 4     | 2000  |\n+-------+-------+",
        "output": "+------+-------+\n| name | bonus |\n+------+-------+\n| Brad | null  |\n| John | null  |\n| Dan  | 500   |\n+------+-------+"
      }
    ]
  },
  {
    "id": 470,
    "title": "Shortest Unsorted Continuous Subarray",
    "slug": "shortest-unsorted-continuous-subarray",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "Given an integer array nums, you need to find one continuous subarray such that if you only sort this subarray in non-decreasing order, then the whole array will be sorted in non-decreasing order. Return the shortest such subarray and output its length. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [2,6,4,8,10,9,15]",
        "output": "5"
      },
      {
        "input": "nums = [1,2,3,4]",
        "output": "0"
      },
      {
        "input": "nums = [1]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "nums = [2,6,4,8,10,9,15]",
        "output": "5"
      },
      {
        "input": "nums = [1,2,3,4]",
        "output": "0"
      },
      {
        "input": "nums = [1]",
        "output": "0"
      }
    ]
  },
  {
    "id": 471,
    "title": "Delete Operation for Two Strings",
    "slug": "delete-operation-for-two-strings",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "dp"
    ],
    "statement": "Given two strings word1 and word2, return the minimum number of steps required to make word1 and word2 the same. In one step, you can delete exactly one character in either string. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "word1 = \"sea\", word2 = \"eat\"",
        "output": "2"
      },
      {
        "input": "word1 = \"leetcode\", word2 = \"etco\"",
        "output": "4"
      }
    ],
    "testcases": [
      {
        "input": "word1 = \"sea\", word2 = \"eat\"",
        "output": "2"
      },
      {
        "input": "word1 = \"leetcode\", word2 = \"etco\"",
        "output": "4"
      }
    ]
  },
  {
    "id": 472,
    "title": "Find Customer Referee",
    "slug": "find-customer-referee",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Customer Find the names of the customer that are either: Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Customer table:\n+----+------+------------+\n| id | name | referee_id |\n+----+------+------------+\n| 1  | Will | null       |\n| 2  | Jane | null       |\n| 3  | Alex | 2          |\n| 4  | Bill | null       |\n| 5  | Zack | 1          |\n| 6  | Mark | 2          |\n+----+------+------------+",
        "output": "+------+\n| name |\n+------+\n| Will |\n| Jane |\n| Bill |\n| Zack |\n+------+"
      }
    ],
    "testcases": [
      {
        "input": "Customer table:\n+----+------+------------+\n| id | name | referee_id |\n+----+------+------------+\n| 1  | Will | null       |\n| 2  | Jane | null       |\n| 3  | Alex | 2          |\n| 4  | Bill | null       |\n| 5  | Zack | 1          |\n| 6  | Mark | 2          |\n+----+------+------------+",
        "output": "+------+\n| name |\n+------+\n| Will |\n| Jane |\n| Bill |\n| Zack |\n+------+"
      }
    ]
  },
  {
    "id": 473,
    "title": "Investments in 2016",
    "slug": "investments-in-2016",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Insurance Write a solution to report the sum of all total investment values in 2016 tiv_2016, for all policyholders who: Round tiv_2016 to two decimal places. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Insurance table:\n+-----+----------+----------+-----+-----+\n| pid | tiv_2015 | tiv_2016 | lat | lon |\n+-----+----------+----------+-----+-----+\n| 1   | 10       | 5        | 10  | 10  |\n| 2   | 20       | 20       | 20  | 20  |\n| 3   | 10       | 30       | 20  | 20  |\n| 4   | 10       | 40       | 40  | 40  |\n+-----+----------+----------+-----+-----+",
        "output": "+----------+\n| tiv_2016 |\n+----------+\n| 45.00    |\n+----------+"
      }
    ],
    "testcases": [
      {
        "input": "Insurance table:\n+-----+----------+----------+-----+-----+\n| pid | tiv_2015 | tiv_2016 | lat | lon |\n+-----+----------+----------+-----+-----+\n| 1   | 10       | 5        | 10  | 10  |\n| 2   | 20       | 20       | 20  | 20  |\n| 3   | 10       | 30       | 20  | 20  |\n| 4   | 10       | 40       | 40  | 40  |\n+-----+----------+----------+-----+-----+",
        "output": "+----------+\n| tiv_2016 |\n+----------+\n| 45.00    |\n+----------+"
      }
    ]
  },
  {
    "id": 474,
    "title": "Customer Placing the Largest Number of Orders",
    "slug": "customer-placing-the-largest-number-of-orders",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Orders Write a solution to find the customer_number for the customer who has placed the largest number of orders. The test cases are generated so that exactly one customer will have placed more orders than any other customer. The result format is in the following example. Example 1: Follow up: What if more than one customer has the largest number of orders, can you find all the customer_number in this case?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Orders table:\n+--------------+-----------------+\n| order_number | customer_number |\n+--------------+-----------------+\n| 1            | 1               |\n| 2            | 2               |\n| 3            | 3               |\n| 4            | 3               |\n+--------------+-----------------+",
        "output": "+-----------------+\n| customer_number |\n+-----------------+\n| 3               |\n+-----------------+"
      }
    ],
    "testcases": [
      {
        "input": "Orders table:\n+--------------+-----------------+\n| order_number | customer_number |\n+--------------+-----------------+\n| 1            | 1               |\n| 2            | 2               |\n| 3            | 3               |\n| 4            | 3               |\n+--------------+-----------------+",
        "output": "+-----------------+\n| customer_number |\n+-----------------+\n| 3               |\n+-----------------+"
      }
    ]
  },
  {
    "id": 475,
    "title": "Erect the Fence",
    "slug": "erect-the-fence",
    "difficulty": "Hard",
    "topics": [
      "arrays",
      "math"
    ],
    "statement": "You are given an array trees where trees[i] = [xi, yi] represents the location of a tree in the garden. Fence the entire garden using the minimum length of rope, as it is expensive. The garden is well-fenced only if all the trees are enclosed. Return the coordinates of trees that are exactly located on the fence perimeter. You may return the answer in any order. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "trees = [[1,1],[2,2],[2,0],[2,4],[3,3],[4,2]]",
        "output": "[[1,1],[2,0],[4,2],[3,3],[2,4]]"
      },
      {
        "input": "trees = [[1,2],[2,2],[4,2]]",
        "output": "[[4,2],[2,2],[1,2]]"
      }
    ],
    "testcases": [
      {
        "input": "trees = [[1,1],[2,2],[2,0],[2,4],[3,3],[4,2]]",
        "output": "[[1,1],[2,0],[4,2],[3,3],[2,4]]"
      },
      {
        "input": "trees = [[1,2],[2,2],[4,2]]",
        "output": "[[4,2],[2,2],[1,2]]"
      }
    ]
  },
  {
    "id": 476,
    "title": "N-ary Tree Preorder Traversal",
    "slug": "n-ary-tree-preorder-traversal",
    "difficulty": "Easy",
    "topics": [
      "dfs"
    ],
    "statement": "Given the root of an n-ary tree, return the preorder traversal of its nodes' values. Nary-Tree input serialization is represented in their level order traversal. Each group of children is separated by the null value (See examples) Example 1: Example 2: Constraints: Follow up: Recursive solution is trivial, could you do it iteratively?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,null,3,2,4,null,5,6]",
        "output": "[1,3,5,6,2,4]"
      },
      {
        "input": "root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]",
        "output": "[1,2,3,6,7,11,14,4,8,12,5,9,13,10]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,null,3,2,4,null,5,6]",
        "output": "[1,3,5,6,2,4]"
      },
      {
        "input": "root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]",
        "output": "[1,2,3,6,7,11,14,4,8,12,5,9,13,10]"
      }
    ]
  },
  {
    "id": 477,
    "title": "N-ary Tree Postorder Traversal",
    "slug": "n-ary-tree-postorder-traversal",
    "difficulty": "Easy",
    "topics": [
      "dfs"
    ],
    "statement": "Given the root of an n-ary tree, return the postorder traversal of its nodes' values. Nary-Tree input serialization is represented in their level order traversal. Each group of children is separated by the null value (See examples) Example 1: Example 2: Constraints: Follow up: Recursive solution is trivial, could you do it iteratively?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,null,3,2,4,null,5,6]",
        "output": "[5,6,3,2,4,1]"
      },
      {
        "input": "root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]",
        "output": "[2,6,14,11,7,3,12,8,4,13,9,10,5,1]"
      }
    ],
    "testcases": [
      {
        "input": "root = [1,null,3,2,4,null,5,6]",
        "output": "[5,6,3,2,4,1]"
      },
      {
        "input": "root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]",
        "output": "[2,6,14,11,7,3,12,8,4,13,9,10,5,1]"
      }
    ]
  },
  {
    "id": 478,
    "title": "Tag Validator",
    "slug": "tag-validator",
    "difficulty": "Hard",
    "topics": [
      "strings"
    ],
    "statement": "Given a string representing a code snippet, implement a tag validator to parse the code and return whether it is valid. A code snippet is valid if all the following rules hold: Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "code = \"<DIV>This is the first line <![CDATA[<div>]]></DIV>\"",
        "output": "true"
      },
      {
        "input": "code = \"<DIV>>>  ![cdata[]] <![CDATA[<div>]>]]>]]>>]</DIV>\"",
        "output": "true"
      },
      {
        "input": "code = \"<A>  <B> </A>   </B>\"",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "code = \"<DIV>This is the first line <![CDATA[<div>]]></DIV>\"",
        "output": "true"
      },
      {
        "input": "code = \"<DIV>>>  ![cdata[]] <![CDATA[<div>]>]]>]]>>]</DIV>\"",
        "output": "true"
      },
      {
        "input": "code = \"<A>  <B> </A>   </B>\"",
        "output": "false"
      }
    ]
  },
  {
    "id": 479,
    "title": "Fraction Addition and Subtraction",
    "slug": "fraction-addition-and-subtraction",
    "difficulty": "Medium",
    "topics": [
      "math",
      "strings"
    ],
    "statement": "Given a string expression representing an expression of fraction addition and subtraction, return the calculation result in string format. The final result should be an irreducible fraction. If your final result is an integer, change it to the format of a fraction that has a denominator 1. So in this case, 2 should be converted to 2/1. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "expression = \"-1/2+1/2\"",
        "output": "\"0/1\""
      },
      {
        "input": "expression = \"-1/2+1/2+1/3\"",
        "output": "\"1/3\""
      },
      {
        "input": "expression = \"1/3-1/2\"",
        "output": "\"-1/6\""
      }
    ],
    "testcases": [
      {
        "input": "expression = \"-1/2+1/2\"",
        "output": "\"0/1\""
      },
      {
        "input": "expression = \"-1/2+1/2+1/3\"",
        "output": "\"1/3\""
      },
      {
        "input": "expression = \"1/3-1/2\"",
        "output": "\"-1/6\""
      }
    ]
  },
  {
    "id": 480,
    "title": "Valid Square",
    "slug": "valid-square",
    "difficulty": "Medium",
    "topics": [
      "math"
    ],
    "statement": "Given the coordinates of four points in 2D space p1, p2, p3 and p4, return true if the four points construct a square. The coordinate of a point pi is represented as [xi, yi]. The input is not given in any order. A valid square has four equal sides with positive length and four equal angles (90-degree angles). Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "p1 = [0,0], p2 = [1,1], p3 = [1,0], p4 = [0,1]",
        "output": "true"
      },
      {
        "input": "p1 = [0,0], p2 = [1,1], p3 = [1,0], p4 = [0,12]",
        "output": "false"
      },
      {
        "input": "p1 = [1,0], p2 = [-1,0], p3 = [0,1], p4 = [0,-1]",
        "output": "true"
      }
    ],
    "testcases": [
      {
        "input": "p1 = [0,0], p2 = [1,1], p3 = [1,0], p4 = [0,1]",
        "output": "true"
      },
      {
        "input": "p1 = [0,0], p2 = [1,1], p3 = [1,0], p4 = [0,12]",
        "output": "false"
      },
      {
        "input": "p1 = [1,0], p2 = [-1,0], p3 = [0,1], p4 = [0,-1]",
        "output": "true"
      }
    ]
  },
  {
    "id": 481,
    "title": "Longest Harmonious Subsequence",
    "slug": "longest-harmonious-subsequence",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "hash"
    ],
    "statement": "We define a harmonious array as an array where the difference between its maximum value and its minimum value is exactly 1. Given an integer array nums, return the length of its longest harmonious subsequence among all its possible subsequences. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [1,3,2,2,5,2,3,7]",
        "output": "5"
      },
      {
        "input": "nums = [1,2,3,4]",
        "output": "2"
      },
      {
        "input": "nums = [1,1,1,1]",
        "output": "0"
      }
    ],
    "testcases": [
      {
        "input": "nums = [1,3,2,2,5,2,3,7]",
        "output": "5"
      },
      {
        "input": "nums = [1,2,3,4]",
        "output": "2"
      },
      {
        "input": "nums = [1,1,1,1]",
        "output": "0"
      }
    ]
  },
  {
    "id": 482,
    "title": "Big Countries",
    "slug": "big-countries",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: World A country is big if: Write a solution to find the name, population, and area of the big countries. Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "World table:\n+-------------+-----------+---------+------------+--------------+\n| name        | continent | area    | population | gdp          |\n+-------------+-----------+---------+------------+--------------+\n| Afghanistan | Asia      | 652230  | 25500100   | 20343000000  |\n| Albania     | Europe    | 28748   | 2831741    | 12960000000  |\n| Algeria     | Africa    | 2381741 | 37100000   | 188681000000 |\n| Andorra     | Europe    | 468     | 78115      | 3712000000   |\n| Angola      | Africa    | 1246700 | 20609294   | 100990000000 |\n+-------------+-----------+---------+------------+--------------+",
        "output": "+-------------+------------+---------+\n| name        | population | area    |\n+-------------+------------+---------+\n| Afghanistan | 25500100   | 652230  |\n| Algeria     | 37100000   | 2381741 |\n+-------------+------------+---------+"
      }
    ],
    "testcases": [
      {
        "input": "World table:\n+-------------+-----------+---------+------------+--------------+\n| name        | continent | area    | population | gdp          |\n+-------------+-----------+---------+------------+--------------+\n| Afghanistan | Asia      | 652230  | 25500100   | 20343000000  |\n| Albania     | Europe    | 28748   | 2831741    | 12960000000  |\n| Algeria     | Africa    | 2381741 | 37100000   | 188681000000 |\n| Andorra     | Europe    | 468     | 78115      | 3712000000   |\n| Angola      | Africa    | 1246700 | 20609294   | 100990000000 |\n+-------------+-----------+---------+------------+--------------+",
        "output": "+-------------+------------+---------+\n| name        | population | area    |\n+-------------+------------+---------+\n| Afghanistan | 25500100   | 652230  |\n| Algeria     | 37100000   | 2381741 |\n+-------------+------------+---------+"
      }
    ]
  },
  {
    "id": 483,
    "title": "Classes With at Least 5 Students",
    "slug": "classes-with-at-least-5-students",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Courses Write a solution to find all the classes that have at least five students. Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Courses table:\n+---------+----------+\n| student | class    |\n+---------+----------+\n| A       | Math     |\n| B       | English  |\n| C       | Math     |\n| D       | Biology  |\n| E       | Math     |\n| F       | Computer |\n| G       | Math     |\n| H       | Math     |\n| I       | Math     |\n+---------+----------+",
        "output": "+---------+\n| class   |\n+---------+\n| Math    |\n+---------+"
      }
    ],
    "testcases": [
      {
        "input": "Courses table:\n+---------+----------+\n| student | class    |\n+---------+----------+\n| A       | Math     |\n| B       | English  |\n| C       | Math     |\n| D       | Biology  |\n| E       | Math     |\n| F       | Computer |\n| G       | Math     |\n| H       | Math     |\n| I       | Math     |\n+---------+----------+",
        "output": "+---------+\n| class   |\n+---------+\n| Math    |\n+---------+"
      }
    ]
  },
  {
    "id": 484,
    "title": "Range Addition II",
    "slug": "range-addition-ii",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "math"
    ],
    "statement": "You are given an m x n matrix M initialized with all 0's and an array of operations ops, where ops[i] = [ai, bi] means M[x][y] should be incremented by one for all 0 <= x < ai and 0 <= y < bi. Count and return the number of maximum integers in the matrix after performing all the operations. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "m = 3, n = 3, ops = [[2,2],[3,3]]",
        "output": "4"
      },
      {
        "input": "m = 3, n = 3, ops = [[2,2],[3,3],[3,3],[3,3],[2,2],[3,3],[3,3],[3,3],[2,2],[3,3],[3,3],[3,3]]",
        "output": "4"
      },
      {
        "input": "m = 3, n = 3, ops = []",
        "output": "9"
      }
    ],
    "testcases": [
      {
        "input": "m = 3, n = 3, ops = [[2,2],[3,3]]",
        "output": "4"
      },
      {
        "input": "m = 3, n = 3, ops = [[2,2],[3,3],[3,3],[3,3],[2,2],[3,3],[3,3],[3,3],[2,2],[3,3],[3,3],[3,3]]",
        "output": "4"
      },
      {
        "input": "m = 3, n = 3, ops = []",
        "output": "9"
      }
    ]
  },
  {
    "id": 485,
    "title": "Minimum Index Sum of Two Lists",
    "slug": "minimum-index-sum-of-two-lists",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "hash",
      "strings"
    ],
    "statement": "Given two arrays of strings list1 and list2, find the common strings with the least index sum. A common string is a string that appeared in both list1 and list2. A common string with the least index sum is a common string such that if it appeared at list1[i] and list2[j] then i + j should be the minimum value among all the other common strings. Return all the common strings with the least index sum. Return the answer in any order. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "list1 = [\"Shogun\",\"Tapioca Express\",\"Burger King\",\"KFC\"], list2 = [\"Piatti\",\"The Grill at Torrey Pines\",\"Hungry Hunter Steakhouse\",\"Shogun\"]",
        "output": "[\"Shogun\"]"
      },
      {
        "input": "list1 = [\"Shogun\",\"Tapioca Express\",\"Burger King\",\"KFC\"], list2 = [\"KFC\",\"Shogun\",\"Burger King\"]",
        "output": "[\"Shogun\"]"
      },
      {
        "input": "list1 = [\"happy\",\"sad\",\"good\"], list2 = [\"sad\",\"happy\",\"good\"]",
        "output": "[\"sad\",\"happy\"]"
      }
    ],
    "testcases": [
      {
        "input": "list1 = [\"Shogun\",\"Tapioca Express\",\"Burger King\",\"KFC\"], list2 = [\"Piatti\",\"The Grill at Torrey Pines\",\"Hungry Hunter Steakhouse\",\"Shogun\"]",
        "output": "[\"Shogun\"]"
      },
      {
        "input": "list1 = [\"Shogun\",\"Tapioca Express\",\"Burger King\",\"KFC\"], list2 = [\"KFC\",\"Shogun\",\"Burger King\"]",
        "output": "[\"Shogun\"]"
      },
      {
        "input": "list1 = [\"happy\",\"sad\",\"good\"], list2 = [\"sad\",\"happy\",\"good\"]",
        "output": "[\"sad\",\"happy\"]"
      }
    ]
  },
  {
    "id": 486,
    "title": "Non-negative Integers without Consecutive Ones",
    "slug": "non-negative-integers-without-consecutive-ones",
    "difficulty": "Hard",
    "topics": [
      "dp"
    ],
    "statement": "Given a positive integer n, return the number of the integers in the range [0, n] whose binary representations do not contain consecutive ones. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "n = 5",
        "output": "5"
      },
      {
        "input": "n = 1",
        "output": "2"
      },
      {
        "input": "n = 2",
        "output": "3"
      }
    ],
    "testcases": [
      {
        "input": "n = 5",
        "output": "5"
      },
      {
        "input": "n = 1",
        "output": "2"
      },
      {
        "input": "n = 2",
        "output": "3"
      }
    ]
  },
  {
    "id": 487,
    "title": "Human Traffic of Stadium",
    "slug": "human-traffic-of-stadium",
    "difficulty": "Hard",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Stadium Write a solution to display the records with three or more rows with consecutive id's, and the number of people is greater than or equal to 100 for each. Return the result table ordered by visit_date in ascending order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Stadium table:\n+------+------------+-----------+\n| id   | visit_date | people    |\n+------+------------+-----------+\n| 1    | 2017-01-01 | 10        |\n| 2    | 2017-01-02 | 109       |\n| 3    | 2017-01-03 | 150       |\n| 4    | 2017-01-04 | 99        |\n| 5    | 2017-01-05 | 145       |\n| 6    | 2017-01-06 | 1455      |\n| 7    | 2017-01-07 | 199       |\n| 8    | 2017-01-09 | 188       |\n+------+------------+-----------+",
        "output": "+------+------------+-----------+\n| id   | visit_date | people    |\n+------+------------+-----------+\n| 5    | 2017-01-05 | 145       |\n| 6    | 2017-01-06 | 1455      |\n| 7    | 2017-01-07 | 199       |\n| 8    | 2017-01-09 | 188       |\n+------+------------+-----------+"
      }
    ],
    "testcases": [
      {
        "input": "Stadium table:\n+------+------------+-----------+\n| id   | visit_date | people    |\n+------+------------+-----------+\n| 1    | 2017-01-01 | 10        |\n| 2    | 2017-01-02 | 109       |\n| 3    | 2017-01-03 | 150       |\n| 4    | 2017-01-04 | 99        |\n| 5    | 2017-01-05 | 145       |\n| 6    | 2017-01-06 | 1455      |\n| 7    | 2017-01-07 | 199       |\n| 8    | 2017-01-09 | 188       |\n+------+------------+-----------+",
        "output": "+------+------------+-----------+\n| id   | visit_date | people    |\n+------+------------+-----------+\n| 5    | 2017-01-05 | 145       |\n| 6    | 2017-01-06 | 1455      |\n| 7    | 2017-01-07 | 199       |\n| 8    | 2017-01-09 | 188       |\n+------+------------+-----------+"
      }
    ]
  },
  {
    "id": 488,
    "title": "Friend Requests II: Who Has the Most Friends",
    "slug": "friend-requests-ii-who-has-the-most-friends",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Table: RequestAccepted Write a solution to find the people who have the most friends and the most friends number. The test cases are generated so that only one person has the most friends. The result format is in the following example. Example 1: Follow up: In the real world, multiple people could have the same most number of friends. Could you find all these people in this case?",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "RequestAccepted table:\n+--------------+-------------+-------------+\n| requester_id | accepter_id | accept_date |\n+--------------+-------------+-------------+\n| 1            | 2           | 2016/06/03  |\n| 1            | 3           | 2016/06/08  |\n| 2            | 3           | 2016/06/08  |\n| 3            | 4           | 2016/06/09  |\n+--------------+-------------+-------------+",
        "output": "+----+-----+\n| id | num |\n+----+-----+\n| 3  | 3   |\n+----+-----+"
      }
    ],
    "testcases": [
      {
        "input": "RequestAccepted table:\n+--------------+-------------+-------------+\n| requester_id | accepter_id | accept_date |\n+--------------+-------------+-------------+\n| 1            | 2           | 2016/06/03  |\n| 1            | 3           | 2016/06/08  |\n| 2            | 3           | 2016/06/08  |\n| 3            | 4           | 2016/06/09  |\n+--------------+-------------+-------------+",
        "output": "+----+-----+\n| id | num |\n+----+-----+\n| 3  | 3   |\n+----+-----+"
      }
    ]
  },
  {
    "id": 489,
    "title": "Can Place Flowers",
    "slug": "can-place-flowers",
    "difficulty": "Easy",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "You have a long flowerbed in which some of the plots are planted, and some are not. However, flowers cannot be planted in adjacent plots. Given an integer array flowerbed containing 0's and 1's, where 0 means empty and 1 means not empty, and an integer n, return true if n new flowers can be planted in the flowerbed without violating the no-adjacent-flowers rule and false otherwise. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "flowerbed = [1,0,0,0,1], n = 1",
        "output": "true"
      },
      {
        "input": "flowerbed = [1,0,0,0,1], n = 2",
        "output": "false"
      }
    ],
    "testcases": [
      {
        "input": "flowerbed = [1,0,0,0,1], n = 1",
        "output": "true"
      },
      {
        "input": "flowerbed = [1,0,0,0,1], n = 2",
        "output": "false"
      }
    ]
  },
  {
    "id": 490,
    "title": "Construct String from Binary Tree",
    "slug": "construct-string-from-binary-tree",
    "difficulty": "Medium",
    "topics": [
      "strings",
      "dfs"
    ],
    "statement": "Given the root node of a binary tree, your task is to create a string representation of the tree following a specific set of formatting rules. The representation should be based on a preorder traversal of the binary tree and must adhere to the following guidelines: Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root = [1,2,3,4]",
        "output": "\"1(2(4))(3)\""
      },
      {
        "input": "root = [1,2,3,null,4]",
        "output": "\"1(2()(4))(3)\""
      }
    ],
    "testcases": [
      {
        "input": "root = [1,2,3,4]",
        "output": "\"1(2(4))(3)\""
      },
      {
        "input": "root = [1,2,3,null,4]",
        "output": "\"1(2()(4))(3)\""
      }
    ]
  },
  {
    "id": 491,
    "title": "Sales Person",
    "slug": "sales-person",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: SalesPerson Table: Company Table: Orders Write a solution to find the names of all the salespersons who did not have any orders related to the company with the name \"RED\". Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "SalesPerson table:\n+----------+------+--------+-----------------+------------+\n| sales_id | name | salary | commission_rate | hire_date  |\n+----------+------+--------+-----------------+------------+\n| 1        | John | 100000 | 6               | 4/1/2006   |\n| 2        | Amy  | 12000  | 5               | 5/1/2010   |\n| 3        | Mark | 65000  | 12              | 12/25/2008 |\n| 4        | Pam  | 25000  | 25              | 1/1/2005   |\n| 5        | Alex | 5000   | 10              | 2/3/2007   |\n+----------+------+--------+-----------------+------------+\nCompany table:\n+--------+--------+----------+\n| com_id | name   | city     |\n+--------+--------+----------+\n| 1      | RED    | Boston   |\n| 2      | ORANGE | New York |\n| 3      | YELLOW | Boston   |\n| 4      | GREEN  | Austin   |\n+--------+--------+----------+\nOrders table:\n+----------+------------+--------+----------+--------+\n| order_id | order_date | com_id | sales_id | amount |\n+----------+------------+--------+----------+--------+\n| 1        | 1/1/2014   | 3      | 4        | 10000  |\n| 2        | 2/1/2014   | 4      | 5        | 5000   |\n| 3        | 3/1/2014   | 1      | 1        | 50000  |\n| 4        | 4/1/2014   | 1      | 4        | 25000  |\n+----------+------------+--------+----------+--------+",
        "output": "+------+\n| name |\n+------+\n| Amy  |\n| Mark |\n| Alex |\n+------+"
      }
    ],
    "testcases": [
      {
        "input": "SalesPerson table:\n+----------+------+--------+-----------------+------------+\n| sales_id | name | salary | commission_rate | hire_date  |\n+----------+------+--------+-----------------+------------+\n| 1        | John | 100000 | 6               | 4/1/2006   |\n| 2        | Amy  | 12000  | 5               | 5/1/2010   |\n| 3        | Mark | 65000  | 12              | 12/25/2008 |\n| 4        | Pam  | 25000  | 25              | 1/1/2005   |\n| 5        | Alex | 5000   | 10              | 2/3/2007   |\n+----------+------+--------+-----------------+------------+\nCompany table:\n+--------+--------+----------+\n| com_id | name   | city     |\n+--------+--------+----------+\n| 1      | RED    | Boston   |\n| 2      | ORANGE | New York |\n| 3      | YELLOW | Boston   |\n| 4      | GREEN  | Austin   |\n+--------+--------+----------+\nOrders table:\n+----------+------------+--------+----------+--------+\n| order_id | order_date | com_id | sales_id | amount |\n+----------+------------+--------+----------+--------+\n| 1        | 1/1/2014   | 3      | 4        | 10000  |\n| 2        | 2/1/2014   | 4      | 5        | 5000   |\n| 3        | 3/1/2014   | 1      | 1        | 50000  |\n| 4        | 4/1/2014   | 1      | 4        | 25000  |\n+----------+------------+--------+----------+--------+",
        "output": "+------+\n| name |\n+------+\n| Amy  |\n| Mark |\n| Alex |\n+------+"
      }
    ]
  },
  {
    "id": 492,
    "title": "Tree Node",
    "slug": "tree-node",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Tree Each node in the tree can be one of three types: Write a solution to report the type of each node in the tree. Return the result table in any order. The result format is in the following example. Example 1: Example 2: Note: This question is the same as 3054: Binary Tree Nodes.",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Tree table:\n+----+------+\n| id | p_id |\n+----+------+\n| 1  | null |\n| 2  | 1    |\n| 3  | 1    |\n| 4  | 2    |\n| 5  | 2    |\n+----+------+",
        "output": "+----+-------+\n| id | type  |\n+----+-------+\n| 1  | Root  |\n| 2  | Inner |\n| 3  | Leaf  |\n| 4  | Leaf  |\n| 5  | Leaf  |\n+----+-------+"
      },
      {
        "input": "Tree table:\n+----+------+\n| id | p_id |\n+----+------+\n| 1  | null |\n+----+------+",
        "output": "+----+-------+\n| id | type  |\n+----+-------+\n| 1  | Root  |\n+----+-------+"
      }
    ],
    "testcases": [
      {
        "input": "Tree table:\n+----+------+\n| id | p_id |\n+----+------+\n| 1  | null |\n| 2  | 1    |\n| 3  | 1    |\n| 4  | 2    |\n| 5  | 2    |\n+----+------+",
        "output": "+----+-------+\n| id | type  |\n+----+-------+\n| 1  | Root  |\n| 2  | Inner |\n| 3  | Leaf  |\n| 4  | Leaf  |\n| 5  | Leaf  |\n+----+-------+"
      },
      {
        "input": "Tree table:\n+----+------+\n| id | p_id |\n+----+------+\n| 1  | null |\n+----+------+",
        "output": "+----+-------+\n| id | type  |\n+----+-------+\n| 1  | Root  |\n+----+-------+"
      }
    ]
  },
  {
    "id": 493,
    "title": "Find Duplicate File in System",
    "slug": "find-duplicate-file-in-system",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash",
      "strings"
    ],
    "statement": "Given a list paths of directory info, including the directory path, and all the files with contents in this directory, return all the duplicate files in the file system in terms of their paths. You may return the answer in any order. A group of duplicate files consists of at least two files that have the same content. A single directory info string in the input list has the following format: It means there are n files (f1.txt, f2.txt ... fn.txt) with content (f1_content, f2_content ... fn_content) respectively in the directory \"root/d1/d2/.../dm\". Note that n >= 1 and m >= 0. If m = 0, it means the directory is just the root directory. The output is a list of groups of duplicate file paths. For each group, it contains all the file paths of the files that have the same content. A file path is a string that has the following format: Example 1: Example 2: Constraints: Follow up:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "paths = [\"root/a 1.txt(abcd) 2.txt(efgh)\",\"root/c 3.txt(abcd)\",\"root/c/d 4.txt(efgh)\",\"root 4.txt(efgh)\"]",
        "output": "[[\"root/a/2.txt\",\"root/c/d/4.txt\",\"root/4.txt\"],[\"root/a/1.txt\",\"root/c/3.txt\"]]"
      },
      {
        "input": "paths = [\"root/a 1.txt(abcd) 2.txt(efgh)\",\"root/c 3.txt(abcd)\",\"root/c/d 4.txt(efgh)\"]",
        "output": "[[\"root/a/2.txt\",\"root/c/d/4.txt\"],[\"root/a/1.txt\",\"root/c/3.txt\"]]"
      }
    ],
    "testcases": [
      {
        "input": "paths = [\"root/a 1.txt(abcd) 2.txt(efgh)\",\"root/c 3.txt(abcd)\",\"root/c/d 4.txt(efgh)\",\"root 4.txt(efgh)\"]",
        "output": "[[\"root/a/2.txt\",\"root/c/d/4.txt\",\"root/4.txt\"],[\"root/a/1.txt\",\"root/c/3.txt\"]]"
      },
      {
        "input": "paths = [\"root/a 1.txt(abcd) 2.txt(efgh)\",\"root/c 3.txt(abcd)\",\"root/c/d 4.txt(efgh)\"]",
        "output": "[[\"root/a/2.txt\",\"root/c/d/4.txt\"],[\"root/a/1.txt\",\"root/c/3.txt\"]]"
      }
    ]
  },
  {
    "id": 494,
    "title": "Triangle Judgement",
    "slug": "triangle-judgement",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Triangle Report for every three line segments whether they can form a triangle. Return the result table in any order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Triangle table:\n+----+----+----+\n| x  | y  | z  |\n+----+----+----+\n| 13 | 15 | 30 |\n| 10 | 20 | 15 |\n+----+----+----+",
        "output": "+----+----+----+----------+\n| x  | y  | z  | triangle |\n+----+----+----+----------+\n| 13 | 15 | 30 | No       |\n| 10 | 20 | 15 | Yes      |\n+----+----+----+----------+"
      }
    ],
    "testcases": [
      {
        "input": "Triangle table:\n+----+----+----+\n| x  | y  | z  |\n+----+----+----+\n| 13 | 15 | 30 |\n| 10 | 20 | 15 |\n+----+----+----+",
        "output": "+----+----+----+----------+\n| x  | y  | z  | triangle |\n+----+----+----+----------+\n| 13 | 15 | 30 | No       |\n| 10 | 20 | 15 | Yes      |\n+----+----+----+----------+"
      }
    ]
  },
  {
    "id": 495,
    "title": "Valid Triangle Number",
    "slug": "valid-triangle-number",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "greedy"
    ],
    "statement": "Given an integer array nums, return the number of triplets chosen from the array that can make triangles if we take them as side lengths of a triangle. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "nums = [2,2,3,4]",
        "output": "3"
      },
      {
        "input": "nums = [4,2,3,4]",
        "output": "4"
      }
    ],
    "testcases": [
      {
        "input": "nums = [2,2,3,4]",
        "output": "3"
      },
      {
        "input": "nums = [4,2,3,4]",
        "output": "4"
      }
    ]
  },
  {
    "id": 496,
    "title": "Merge Two Binary Trees",
    "slug": "merge-two-binary-trees",
    "difficulty": "Easy",
    "topics": [
      "dfs",
      "bfs"
    ],
    "statement": "You are given two binary trees root1 and root2. Imagine that when you put one of them to cover the other, some nodes of the two trees are overlapped while the others are not. You need to merge the two trees into a new binary tree. The merge rule is that if two nodes overlap, then sum node values up as the new value of the merged node. Otherwise, the NOT null node will be used as the node of the new tree. Return the merged tree. Note: The merging process must start from the root nodes of both trees. Example 1: Example 2: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "root1 = [1,3,2,5], root2 = [2,1,3,null,4,null,7]",
        "output": "[3,4,5,5,4,null,7]"
      },
      {
        "input": "root1 = [1], root2 = [1,2]",
        "output": "[2,2]"
      }
    ],
    "testcases": [
      {
        "input": "root1 = [1,3,2,5], root2 = [2,1,3,null,4,null,7]",
        "output": "[3,4,5,5,4,null,7]"
      },
      {
        "input": "root1 = [1], root2 = [1,2]",
        "output": "[2,2]"
      }
    ]
  },
  {
    "id": 497,
    "title": "Biggest Single Number",
    "slug": "biggest-single-number",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: MyNumbers A single number is a number that appeared only once in the MyNumbers table. Find the largest single number. If there is no single number, report null. The result format is in the following example. Example 1: Example 2:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "MyNumbers table:\n+-----+\n| num |\n+-----+\n| 8   |\n| 8   |\n| 3   |\n| 3   |\n| 1   |\n| 4   |\n| 5   |\n| 6   |\n+-----+",
        "output": "+-----+\n| num |\n+-----+\n| 6   |\n+-----+"
      },
      {
        "input": "MyNumbers table:\n+-----+\n| num |\n+-----+\n| 8   |\n| 8   |\n| 7   |\n| 7   |\n| 3   |\n| 3   |\n| 3   |\n+-----+",
        "output": "+------+\n| num  |\n+------+\n| null |\n+------+"
      }
    ],
    "testcases": [
      {
        "input": "MyNumbers table:\n+-----+\n| num |\n+-----+\n| 8   |\n| 8   |\n| 3   |\n| 3   |\n| 1   |\n| 4   |\n| 5   |\n| 6   |\n+-----+",
        "output": "+-----+\n| num |\n+-----+\n| 6   |\n+-----+"
      },
      {
        "input": "MyNumbers table:\n+-----+\n| num |\n+-----+\n| 8   |\n| 8   |\n| 7   |\n| 7   |\n| 3   |\n| 3   |\n| 3   |\n+-----+",
        "output": "+------+\n| num  |\n+------+\n| null |\n+------+"
      }
    ]
  },
  {
    "id": 498,
    "title": "Not Boring Movies",
    "slug": "not-boring-movies",
    "difficulty": "Easy",
    "topics": [
      "arrays"
    ],
    "statement": "Table: Cinema Write a solution to report the movies with an odd-numbered ID and a description that is not \"boring\". Return the result table ordered by rating in descending order. The result format is in the following example. Example 1:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "Cinema table:\n+----+------------+-------------+--------+\n| id | movie      | description | rating |\n+----+------------+-------------+--------+\n| 1  | War        | great 3D    | 8.9    |\n| 2  | Science    | fiction     | 8.5    |\n| 3  | irish      | boring      | 6.2    |\n| 4  | Ice song   | Fantacy     | 8.6    |\n| 5  | House card | Interesting | 9.1    |\n+----+------------+-------------+--------+",
        "output": "+----+------------+-------------+--------+\n| id | movie      | description | rating |\n+----+------------+-------------+--------+\n| 5  | House card | Interesting | 9.1    |\n| 1  | War        | great 3D    | 8.9    |\n+----+------------+-------------+--------+"
      }
    ],
    "testcases": [
      {
        "input": "Cinema table:\n+----+------------+-------------+--------+\n| id | movie      | description | rating |\n+----+------------+-------------+--------+\n| 1  | War        | great 3D    | 8.9    |\n| 2  | Science    | fiction     | 8.5    |\n| 3  | irish      | boring      | 6.2    |\n| 4  | Ice song   | Fantacy     | 8.6    |\n| 5  | House card | Interesting | 9.1    |\n+----+------------+-------------+--------+",
        "output": "+----+------------+-------------+--------+\n| id | movie      | description | rating |\n+----+------------+-------------+--------+\n| 5  | House card | Interesting | 9.1    |\n| 1  | War        | great 3D    | 8.9    |\n+----+------------+-------------+--------+"
      }
    ]
  },
  {
    "id": 499,
    "title": "Task Scheduler",
    "slug": "task-scheduler",
    "difficulty": "Medium",
    "topics": [
      "arrays",
      "hash",
      "greedy"
    ],
    "statement": "You are given an array of CPU tasks, each labeled with a letter from A to Z, and a number n. Each CPU interval can be idle or allow the completion of one task. Tasks can be completed in any order, but there's a constraint: there has to be a gap of at least n intervals between two tasks with the same label. Return the minimum number of CPU intervals required to complete all tasks. Example 1: Example 2: Example 3: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [
      {
        "input": "tasks = [\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"], n = 2",
        "output": "8"
      },
      {
        "input": "tasks = [\"A\",\"C\",\"A\",\"B\",\"D\",\"B\"], n = 1",
        "output": "6"
      },
      {
        "input": "tasks = [\"A\",\"A\",\"A\", \"B\",\"B\",\"B\"], n = 3",
        "output": "10"
      }
    ],
    "testcases": [
      {
        "input": "tasks = [\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"], n = 2",
        "output": "8"
      },
      {
        "input": "tasks = [\"A\",\"C\",\"A\",\"B\",\"D\",\"B\"], n = 1",
        "output": "6"
      },
      {
        "input": "tasks = [\"A\",\"A\",\"A\", \"B\",\"B\",\"B\"], n = 3",
        "output": "10"
      }
    ]
  },
  {
    "id": 500,
    "title": "Design Circular Queue",
    "slug": "design-circular-queue",
    "difficulty": "Medium",
    "topics": [
      "arrays"
    ],
    "statement": "Design your implementation of the circular queue. The circular queue is a linear data structure in which the operations are performed based on FIFO (First In First Out) principle, and the last position is connected back to the first position to make a circle. It is also called \"Ring Buffer\". One of the benefits of the circular queue is that we can make use of the spaces in front of the queue. In a normal queue, once the queue becomes full, we cannot insert the next element even if there is a space in front of the queue. But using the circular queue, we can use the space to store new values. Implement the MyCircularQueue class: You must solve the problem without using the built-in queue data structure in your programming language. Example 1: Constraints:",
    "ioFormat": "Use the input/output format shown in the examples.",
    "examples": [],
    "testcases": []
  }
];

export default mockProblems;
