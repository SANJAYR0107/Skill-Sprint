import mockProblems from "../../../frontend/src/data/leetcodeProblems.js";

const problemMap = new Map(
  (mockProblems || []).map((problem) => [problem.slug, problem])
);

export const getProblemBySlug = (slug) => {
  if (!slug) return null;
  return problemMap.get(slug) || null;
};

