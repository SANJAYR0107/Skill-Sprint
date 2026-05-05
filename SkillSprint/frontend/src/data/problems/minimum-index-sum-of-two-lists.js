const problem = {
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
};

export default problem;
