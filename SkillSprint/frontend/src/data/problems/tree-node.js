const problem = {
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
};

export default problem;
