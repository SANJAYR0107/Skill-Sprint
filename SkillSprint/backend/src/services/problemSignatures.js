import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATASET_PATH = path.resolve(
  __dirname,
  "../../../frontend/src/data/leetcodeProblems.dataset.json"
);

let signatureMap = new Map();

const splitParams = (paramList) =>
  String(paramList || "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

const extractParamName = (param) => {
  const clean = param.replace(/\s+/g, " ").trim();
  if (!clean) return null;
  const tokens = clean.split(" ");
  const last = tokens[tokens.length - 1] || "";
  return last.replace(/[*&[\]]/g, "").trim() || null;
};

const extractParamType = (param) => {
  const clean = param.replace(/\s+/g, " ").trim();
  if (!clean) return null;
  const tokens = clean.split(" ");
  if (tokens.length === 1) return clean;
  const name = tokens[tokens.length - 1];
  const index = clean.lastIndexOf(name);
  if (index === -1) return clean;
  return `${clean.slice(0, index)}${clean.slice(index + name.length)}`.trim();
};

const normalizeType = (type = "") => {
  const t = type.replace(/\s+/g, "").toLowerCase();
  if (!t) return "unknown";
  if (t.includes("listnode")) return "listNode";
  if (t.includes("treenode")) return "treeNode";
  if (t.includes("node")) return "node";
  if (t.includes("vector<vector<int>>") || t.includes("int[][]")) return "intMatrix";
  if (t.includes("vector<int>") || t.includes("int[]") || t.includes("int*"))
    return "intArray";
  if (t.includes("vector<vector<string>>") || t.includes("string[][]")) return "stringMatrix";
  if (t.includes("vector<string>") || t.includes("string[]") || t.includes("char**"))
    return "stringArray";
  if (t.includes("string") || t.includes("char*")) return "string";
  if (t.includes("bool")) return "bool";
  if (t.includes("double") || t.includes("float")) return "float";
  if (t.includes("long")) return "long";
  if (t.includes("int")) return "int";
  return "unknown";
};

const extractSignature = (snippet, lang) => {
  if (!snippet) return null;
  try {
    if (lang === "python") {
      const match = snippet.match(/def\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(([^)]*)\)/);
      if (!match) return null;
      const params = splitParams(match[2]).filter((p) => p && p !== "self");
      return {
        name: match[1],
        params: params.map((p) => p.replace(/\s+/g, "")),
        kinds: params.map(() => "unknown"),
      };
    }

    const match = snippet.match(/\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\(([^)]*)\)\s*\{/);
    if (!match) return null;
    const rawParams = splitParams(match[2]);
    const params = rawParams.map(extractParamName).filter(Boolean);
    const kinds = rawParams.map(extractParamType).map(normalizeType);
    return { name: match[1], params, kinds };
  } catch {
    return null;
  }
};

const loadSignatures = () => {
  try {
    const raw = fs.readFileSync(DATASET_PATH, "utf8");
    const data = JSON.parse(raw);
    const questions = Array.isArray(data?.questions) ? data.questions : [];
    const entries = [];
    questions.forEach((q) => {
      try {
        const snippets = q.code_snippets || {};
        const signatures = {
          python: extractSignature(snippets.python || snippets.python3, "python"),
          java: extractSignature(snippets.java, "java"),
          cpp: extractSignature(snippets.cpp, "cpp"),
          c: extractSignature(snippets.c, "c"),
        };
        if (q.problem_slug) {
          entries.push([q.problem_slug, signatures]);
        }
      } catch {
        // Ignore malformed entries and continue loading others.
      }
    });
    signatureMap = new Map(entries);
  } catch {
    signatureMap = new Map();
  }
};

loadSignatures();

export const getSignatureForProblem = (slug) => {
  if (!slug) return null;
  return signatureMap.get(slug) || null;
};
