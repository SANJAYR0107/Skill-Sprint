const problem = {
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
};

export default problem;
