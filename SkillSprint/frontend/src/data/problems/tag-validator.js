const problem = {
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
};

export default problem;
