const problem = {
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
};

export default problem;
