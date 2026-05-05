const courses = [
  {
    slug: "dsa-foundations",
    title: "DSA Foundations",
    description: "Arrays, hashing, and core problem-solving patterns.",
    lessons: [
      {
        title: "Arrays + Hashing",
        problems: ["two-sum", "contains-duplicate"],
      },
      {
        title: "Greedy Basics",
        problems: ["best-time-to-buy-and-sell-stock", "jump-game"],
      },
      {
        title: "DP Essentials",
        problems: ["climbing-stairs", "maximum-subarray"],
      },
    ],
  },
  {
    slug: "graph-track",
    title: "Graph Track",
    description: "BFS/DFS patterns and graph traversal.",
    lessons: [
      {
        title: "BFS Basics",
        problems: ["rotting-oranges", "number-of-islands"],
      },
      {
        title: "DFS Practice",
        problems: ["graph-valid-tree", "course-schedule"],
      },
      {
        title: "Advanced Graphs",
        problems: ["pacific-atlantic-water-flow", "clone-graph"],
      },
    ],
  },
  {
    slug: "dynamic-programming",
    title: "Dynamic Programming",
    description: "Step-by-step progression in DP.",
    lessons: [
      {
        title: "DP Warmup",
        problems: ["climbing-stairs", "house-robber"],
      },
      {
        title: "DP Table",
        problems: ["coin-change", "minimum-path-sum"],
      },
      {
        title: "DP Advanced",
        problems: ["edit-distance", "word-break"],
      },
    ],
  },
  {
    slug: "array-mastery",
    title: "Array Mastery",
    description: "Build speed with classic array problems.",
    lessons: [
      {
        title: "Two Pointers",
        problems: ["two-sum", "maximum-subarray"],
      },
      {
        title: "Prefix + Sliding Window",
        problems: ["best-time-to-buy-and-sell-stock", "contains-duplicate"],
      },
      {
        title: "Advanced Arrays",
        problems: ["product-of-array-except-self", "jump-game"],
      },
    ],
  },
  {
    slug: "string-fundamentals",
    title: "String Fundamentals",
    description: "Core string patterns and DP on strings.",
    lessons: [
      {
        title: "Basics + Parsing",
        problems: ["word-break", "edit-distance"],
      },
      {
        title: "Hashing + Maps",
        problems: ["contains-duplicate", "two-sum"],
      },
      {
        title: "String DP",
        problems: ["word-break", "edit-distance"],
      },
    ],
  },
  {
    slug: "graph-advanced",
    title: "Graph Advanced",
    description: "Mixed traversal and graph reasoning.",
    lessons: [
      {
        title: "Grid BFS",
        problems: ["rotting-oranges", "number-of-islands"],
      },
      {
        title: "DAG + Scheduling",
        problems: ["course-schedule", "graph-valid-tree"],
      },
      {
        title: "Flood + Reachability",
        problems: ["pacific-atlantic-water-flow", "clone-graph"],
      },
    ],
  },
  {
    slug: "interview-mix",
    title: "Interview Mix",
    description: "Balanced set across topics with increasing difficulty.",
    lessons: [
      {
        title: "Warmup",
        problems: ["two-sum", "climbing-stairs"],
      },
      {
        title: "Core Mediums",
        problems: ["maximum-subarray", "house-robber"],
      },
      {
        title: "Stretch",
        problems: ["coin-change", "edit-distance"],
      },
    ],
  },
];

export default courses;
