const problem = {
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
};

export default problem;
