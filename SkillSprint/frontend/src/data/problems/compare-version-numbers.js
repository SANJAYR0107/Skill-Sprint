const problem = {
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
};

export default problem;
