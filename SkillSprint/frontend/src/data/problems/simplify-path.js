const problem = {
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
};

export default problem;
