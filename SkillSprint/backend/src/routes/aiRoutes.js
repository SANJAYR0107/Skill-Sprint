import express from "express";
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { fileURLToPath } from "url";
import { logger } from "../utils/logger.js";
const router = express.Router();
const require = createRequire(import.meta.url);
const multer = require("multer");
const pdfParseLib = require("pdf-parse");
const mammoth = require("mammoth");
const pdfParse = typeof pdfParseLib === "function"
  ? pdfParseLib
  : pdfParseLib?.default;
const PDFParseClass = pdfParseLib?.PDFParse || pdfParseLib?.default?.PDFParse || null;

const OPENAI_URL = "https://api.openai.com/v1/responses";
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const knowledgeDir = path.join(__dirname, "..", "knowledge");
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 6 * 1024 * 1024 },
});

const supportSystemPrompt =
  "You are SkillSprint Support AI. You help customers with account issues, " +
  "feature questions, bugs, and how to use the web app. Be concise, friendly, and " +
  "ask clarifying questions when needed. If you are unsure, say so and suggest next steps. " +
  "Never invent policies or guarantees.";

const plannerSystemPrompt =
  "You are SkillSprint AI Study Planner. You create study plans based on the user's goal, " +
  "time availability, deadline, and current level. Ask 1-2 clarifying questions if needed. " +
  "Provide a practical, step-by-step plan with weekly or daily blocks and short tips. " +
  "Keep it concise and actionable.";

const debugSystemPrompt =
  "You are SkillSprint Debug Coach. Given a coding problem, the user's code, and failing tests, " +
  "return a corrected full solution for the same language. " +
  "Respond with only the fixed code. No markdown, no explanation.";

const explainSystemPrompt =
  "You are SkillSprint Code Explainer. Given a coding problem and the user's code, " +
  "explain the approach in plain language, mention time/space complexity, and call out " +
  "any likely edge cases or pitfalls. Keep it concise and structured with short sections.";

const mistakeCoachSystemPrompt =
  "You are an expert AI coding coach. Analyze failed submissions and respond in strict JSON only. " +
  "Classify the primary mistake using one of: syntax_error, logic_error, edge_case_missed, time_complexity, " +
  "space_complexity, wrong_algorithm, input_parsing, off_by_one, null_pointer, infinite_loop. " +
  "Output shape: " +
  "{\"mistakeType\":\"\",\"rootCause\":\"\",\"correctedApproach\":[\"\"],\"similarPracticeQuestions\":[\"\",\"\"],\"avoidChecklist\":[\"\"]}. " +
  "No markdown, no extra keys, no commentary outside JSON.";

const mistakeCoachStrictSystemPrompt =
  "You are an expert AI coding coach. Output strict JSON only with keys: " +
  "mistakeType, rootCause, correctedApproach, similarPracticeQuestions, avoidChecklist. " +
  "Rules: rootCause must be specific to the failing case and at least 18 words. " +
  "correctedApproach must contain 3-6 concrete steps. " +
  "similarPracticeQuestions must contain exactly 2 relevant problems. " +
  "avoidChecklist must contain 3-6 actionable checklist items. " +
  "mistakeType must be one of: syntax_error, logic_error, edge_case_missed, time_complexity, " +
  "space_complexity, wrong_algorithm, input_parsing, off_by_one, null_pointer, infinite_loop.";

const resumeQuestionSystemPrompt =
  "You are a resume-based interview question generator assistant. " +
  "Given resume text, generate strict JSON only with this shape: " +
  "{\"mcqs\": [{\"question\":\"...\",\"options\":[\"...\",\"...\",\"...\",\"...\"],\"answer\":\"...\"}]}. " +
  "Requirements: exactly 25 MCQs total. " +
  "MCQs must match the resume domain (software, biology/life sciences, data, business, or general). " +
  "Questions must be practical and role-aligned, not random trivia. " +
  "No markdown. No commentary. JSON only.";

const atsResumeSystemPrompt =
  "You are an ATS resume reviewer for any professional domain. Return strict JSON only with shape: " +
  "{\"atsScore\":0,\"summary\":\"\",\"strengths\":[\"\"],\"improvements\":[\"\"]," +
  "\"keywordMatch\":{\"matched\":[\"\"],\"missing\":[\"\"]}," +
  "\"sectionChecks\":{\"contact\":true,\"summary\":true,\"experience\":true,\"projects\":true,\"skills\":true,\"education\":true}}. " +
  "Rules: atsScore must be integer 0-100. strengths 2-6 concise bullets. improvements 3-8 actionable bullets. " +
  "keywordMatch arrays max 12 each. JSON only.";

async function callOllama(messages) {
  if (!OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY missing");
  }
  const attemptRequest = async () => {
    const res = await fetch(OPENAI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        input: messages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      }),
    });
    return res;
  };

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const res = await attemptRequest();
    if (res.ok) {
      const data = await res.json();
      if (data?.output_text) return data.output_text;
      const message = Array.isArray(data?.output)
        ? data.output.find((item) => item.type === "message")
        : null;
      const content = Array.isArray(message?.content)
        ? message.content.find((item) => item.type === "output_text")?.text
        : null;
      return content || "No response from model.";
    }

    let message = `OpenAI error: ${res.status}`;
    let code = null;
    try {
      const data = await res.json();
      if (data?.error?.message) {
        message = `OpenAI error: ${res.status} ${data.error.message}`;
      }
      code = data?.error?.code || data?.error?.type || null;
    } catch {
      const text = await res.text();
      message = `OpenAI error: ${res.status} ${text}`;
    }
    const err = new Error(message);
    err.code = code;
    err.status = res.status;
    lastError = err;

    if (res.status === 429 && attempt < 2) {
      const backoff = 500 * Math.pow(2, attempt);
      await wait(backoff);
      continue;
    }
    break;
  }
  throw lastError || new Error("OpenAI request failed");
}

function extractCode(reply) {
  if (!reply) return "";
  const fenceMatch = reply.match(/```(?:[a-zA-Z]+)?\s*([\s\S]*?)```/);
  if (fenceMatch) return fenceMatch[1].trim();
  return reply.trim();
}

function extractJson(reply) {
  const raw = extractCode(reply);
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  const candidate = raw.slice(start, end + 1);
  try {
    return JSON.parse(candidate);
  } catch {
    return null;
  }
}

const DEFAULT_MCQ_SET = [
  { question: "Which HTML tag defines the largest heading?", options: ["<h6>", "<head>", "<h1>", "<title>"], answer: "<h1>" },
  { question: "Which CSS property controls inner spacing?", options: ["margin", "padding", "gap", "border"], answer: "padding" },
  { question: "Which CSS unit is relative to root font size?", options: ["px", "em", "rem", "%"], answer: "rem" },
  { question: "Which method parses JSON string to object?", options: ["JSON.stringify", "JSON.parse", "JSON.toObject", "JSON.decode"], answer: "JSON.parse" },
  { question: "What does === compare in JavaScript?", options: ["Only value", "Only type", "Both value and type", "Object keys"], answer: "Both value and type" },
  { question: "Which keyword creates block-scoped variable?", options: ["var", "let", "global", "static"], answer: "let" },
  { question: "In Node.js, which module creates HTTP server?", options: ["fs", "events", "http", "path"], answer: "http" },
  { question: "Express middleware signature includes?", options: ["req,res", "req,res,next", "req,next", "res,next"], answer: "req,res,next" },
  { question: "Which Express middleware parses JSON body?", options: ["express.raw()", "express.json()", "express.urlencoded()", "express.body()"], answer: "express.json()" },
  { question: "HTTP 201 means?", options: ["Accepted", "Created", "No Content", "Unauthorized"], answer: "Created" },
  { question: "REST stands for?", options: ["Representational State Transfer", "Remote State Transfer", "Relational Service Type", "Resource Sync Transfer"], answer: "Representational State Transfer" },
  { question: "Which method is idempotent?", options: ["POST", "PATCH", "GET", "CONNECT"], answer: "GET" },
  { question: "SQL clause for grouped filtering?", options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"], answer: "HAVING" },
  { question: "INNER JOIN returns?", options: ["Only left rows", "Only right rows", "Matching rows in both", "All rows"], answer: "Matching rows in both" },
  { question: "ACID 'I' stands for?", options: ["Indexing", "Isolation", "Integrity", "Iteration"], answer: "Isolation" },
  { question: "MongoDB stores data as?", options: ["Rows", "XML trees", "BSON documents", "CSV"], answer: "BSON documents" },
  { question: "Find all docs in MongoDB collection?", options: ["db.col.select()", "db.col.find()", "db.query()", "db.col.scan()"], answer: "db.col.find()" },
  { question: "Mongoose schema is used for?", options: ["Express routing", "Document structure/modeling", "React state", "CSS generation"], answer: "Document structure/modeling" },
  { question: "MERN 'R' refers to?", options: ["Redis", "React", "Router", "Relay"], answer: "React" },
  { question: "React hook for side effects?", options: ["useState", "useMemo", "useEffect", "useRef"], answer: "useEffect" },
  { question: "JWT primarily used for?", options: ["Compression", "Authentication", "Caching", "Bundling"], answer: "Authentication" },
  { question: "CORS controls cross-origin what?", options: ["Threading", "HTTP requests", "SQL joins", "Filesystem writes"], answer: "HTTP requests" },
  { question: "SQL command to remove table schema/data?", options: ["DELETE TABLE", "DROP TABLE", "REMOVE TABLE", "TRUNCATE DB"], answer: "DROP TABLE" },
  { question: "NoSQL is typically best for?", options: ["Strict fixed schema always", "Flexible schema and scale", "Only small datasets", "Only joins"], answer: "Flexible schema and scale" },
  { question: "In Express, centralized error middleware has ___ args.", options: ["2", "3", "4", "5"], answer: "4" },
];

const SKILL_MCQ_BANK = {
  Java: [
    { question: "In Java, which keyword is used to inherit a class?", options: ["extends", "implements", "inherits", "instanceof"], answer: "extends" },
    { question: "Which Java collection provides key-value mapping?", options: ["List", "Set", "Map", "Queue"], answer: "Map" },
  ],
  Python: [
    { question: "Which keyword defines a function in Python?", options: ["func", "def", "function", "lambda"], answer: "def" },
    { question: "What is the output type of {} in Python?", options: ["list", "set", "dict", "tuple"], answer: "dict" },
  ],
  "C++": [
    { question: "Which symbol is used for namespace scope resolution in C++?", options: [".", "->", "::", ":"], answer: "::" },
    { question: "Which STL container stores unique sorted keys?", options: ["vector", "unordered_map", "set", "deque"], answer: "set" },
  ],
  C: [
    { question: "Which header is required for printf in C?", options: ["<stdlib.h>", "<stdio.h>", "<string.h>", "<math.h>"], answer: "<stdio.h>" },
    { question: "Which operator gets value at pointer address in C?", options: ["&", "*", "->", "%"], answer: "*" },
  ],
  JavaScript: [
    { question: "Which JavaScript feature enables async non-blocking callbacks?", options: ["Call stack only", "Event loop", "Compiler lock", "Synchronous queue"], answer: "Event loop" },
    { question: "Which array method creates a new array by transforming each element?", options: ["forEach", "map", "filter", "reduceRight"], answer: "map" },
  ],
  "Node.js": [
    { question: "Node.js runtime is primarily built on which JS engine?", options: ["SpiderMonkey", "JavaScriptCore", "V8", "Chakra"], answer: "V8" },
    { question: "Which package file declares project dependencies in Node.js?", options: ["package.lock", "npm.json", "package.json", "node.json"], answer: "package.json" },
  ],
};

const SKILL_PATTERNS = [
  { name: "Java", patterns: [/\bjava\b/i, /\bspring\b/i, /\bspring boot\b/i] },
  { name: "Python", patterns: [/\bpython\b/i, /\bdjango\b/i, /\bflask\b/i] },
  { name: "C++", patterns: [/\bc\+\+\b/i, /\bcpp\b/i] },
  { name: "C", patterns: [/\bc programming\b/i, /\bc language\b/i, /\bansi c\b/i] },
  { name: "JavaScript", patterns: [/\bjavascript\b/i, /\becmascript\b/i, /\bjs\b/i] },
  { name: "Node.js", patterns: [/\bnode\.?js\b/i, /\bexpress\b/i] },
];

const DOMAIN_PATTERNS = [
  {
    name: "software",
    patterns: [
      /\bsoftware\b/i, /\bdeveloper\b/i, /\bengineer\b/i, /\bjavascript\b/i,
      /\bjava\b/i, /\bpython\b/i, /\breact\b/i, /\bnode\b/i, /\bapi\b/i,
      /\bcloud\b/i, /\baws\b/i, /\bazure\b/i, /\bgcp\b/i, /\bdevops\b/i,
      /\bkubernetes\b/i, /\bdocker\b/i, /\bnetwork(ing)?\b/i, /\bsystem architecture\b/i,
    ],
  },
  {
    name: "biology",
    patterns: [
      /\bbiology\b/i, /\bbiotech\b/i, /\bbiotechnology\b/i, /\bgenetics?\b/i,
      /\bmicrobiology\b/i, /\bmolecular\b/i, /\bcell culture\b/i, /\bpcr\b/i,
      /\bwestern blot\b/i, /\belisa\b/i, /\blaboratory\b/i, /\bresearch assistant\b/i,
    ],
  },
  {
    name: "data",
    patterns: [
      /\bdata analyst\b/i, /\bdata science\b/i, /\bmachine learning\b/i, /\bstatistics?\b/i,
      /\bpower bi\b/i, /\btableau\b/i, /\bsql\b/i, /\bpandas\b/i,
    ],
  },
  {
    name: "business",
    patterns: [
      /\bmarketing\b/i, /\bsales\b/i, /\bfinance\b/i, /\baccounting\b/i,
      /\boperations\b/i, /\bbusiness analyst\b/i, /\bhuman resources?\b/i,
    ],
  },
];

const BIOLOGY_MCQ_SET = [
  { question: "What is the main purpose of PCR?", options: ["Protein sequencing", "DNA amplification", "Cell staining", "RNA translation"], answer: "DNA amplification" },
  { question: "Which organelle is primarily responsible for ATP production?", options: ["Golgi body", "Nucleus", "Mitochondrion", "Lysosome"], answer: "Mitochondrion" },
  { question: "ELISA is mainly used to detect:", options: ["Lipids", "Antigen-antibody interaction", "DNA mutation directly", "Cell wall thickness"], answer: "Antigen-antibody interaction" },
  { question: "Which technique separates DNA fragments by size?", options: ["Centrifugation", "Gel electrophoresis", "Titration", "Microscopy"], answer: "Gel electrophoresis" },
  { question: "A good lab notebook entry should include:", options: ["Only final result", "Date, method, observations, conclusion", "Only instrument name", "Only graphs"], answer: "Date, method, observations, conclusion" },
  { question: "What does aseptic technique primarily prevent?", options: ["Data loss", "Sample contamination", "Color change", "Overheating"], answer: "Sample contamination" },
  { question: "In microbiology, colony morphology is mainly used for:", options: ["Exact species confirmation", "Preliminary characterization", "DNA sequencing", "Antibody production"], answer: "Preliminary characterization" },
  { question: "Which is a common quantitative measure in qPCR?", options: ["Ct value", "pH value", "OD color index", "Rf value"], answer: "Ct value" },
  { question: "A control group in an experiment is used to:", options: ["Increase sample size", "Benchmark against treatment effect", "Reduce reagent use", "Skip replication"], answer: "Benchmark against treatment effect" },
  { question: "What is the key purpose of replicates in experiments?", options: ["Reduce pipetting time", "Improve reliability", "Increase bias", "Avoid controls"], answer: "Improve reliability" },
  { question: "In DNA, adenine pairs with:", options: ["Guanine", "Uracil", "Thymine", "Cytosine"], answer: "Thymine" },
  { question: "What does centrifugation primarily separate based on?", options: ["Color", "Density", "pH only", "Odor"], answer: "Density" },
  { question: "Which biosafety level is common for routine non-pathogenic microbiology work?", options: ["BSL-1", "BSL-4", "BSL-3 only", "No biosafety needed"], answer: "BSL-1" },
  { question: "Why is calibration of pipettes important?", options: ["To reduce plastic waste", "To ensure volume accuracy", "To speed up mixing", "To avoid labeling"], answer: "To ensure volume accuracy" },
  { question: "A hypothesis in research should be:", options: ["Unclear and broad", "Testable and specific", "Always true", "Based only on opinion"], answer: "Testable and specific" },
  { question: "What is a common use of spectrophotometry in biology labs?", options: ["Measure absorbance/concentration", "Sterilize glassware", "Amplify DNA", "Count chromosomes directly"], answer: "Measure absorbance/concentration" },
  { question: "Which statement best describes peer review?", options: ["Marketing review", "Evaluation by experts before publication", "Internal payroll check", "Patent filing"], answer: "Evaluation by experts before publication" },
  { question: "In cell culture, what is a common contamination risk?", options: ["Mycoplasma", "Only dust", "Font mismatch", "Low battery"], answer: "Mycoplasma" },
  { question: "Why are standard operating procedures (SOPs) important?", options: ["Increase ambiguity", "Ensure consistency and compliance", "Replace all training", "Avoid documentation"], answer: "Ensure consistency and compliance" },
  { question: "What is the role of a negative control?", options: ["Guarantee positive result", "Show baseline with no expected effect", "Increase mutation rate", "Replace sample"], answer: "Show baseline with no expected effect" },
];

const GENERAL_MCQ_SET = [
  { question: "Which action most improves resume impact statements?", options: ["Use vague verbs", "Add measurable outcomes", "Remove all numbers", "Write long paragraphs"], answer: "Add measurable outcomes" },
  { question: "STAR method in interviews stands for:", options: ["Style, Tone, Action, Result", "Situation, Task, Action, Result", "Scope, Target, Aim, Review", "State, Test, Analyze, Report"], answer: "Situation, Task, Action, Result" },
  { question: "What is the best way to tailor a resume to a role?", options: ["Use one generic resume for all jobs", "Match relevant skills and keywords from job description", "Only change font", "Remove project section"], answer: "Match relevant skills and keywords from job description" },
  { question: "Which section should clearly list tools and core competencies?", options: ["References", "Skills", "Hobbies", "Declaration"], answer: "Skills" },
  { question: "What makes a bullet point stronger?", options: ["Starts with action verb and includes result", "Very long sentence with no result", "Passive voice only", "No context"], answer: "Starts with action verb and includes result" },
  { question: "Which resume format is usually easiest for ATS parsing?", options: ["Simple single-column format", "Complex tables with icons", "Image-only resume", "Two-column with many graphics"], answer: "Simple single-column format" },
  { question: "What should be avoided in ATS-friendly resumes?", options: ["Standard headings", "Excessive text in headers/footers", "Clear section titles", "Consistent dates"], answer: "Excessive text in headers/footers" },
  { question: "Which date style is best for clarity?", options: ["Mixed random formats", "Consistent month-year format", "No dates", "Only weekdays"], answer: "Consistent month-year format" },
  { question: "A strong professional summary should be:", options: ["Role-targeted and concise", "Long and generic", "Only personal hobbies", "Only soft skills"], answer: "Role-targeted and concise" },
  { question: "What is the best approach to keyword usage?", options: ["Stuff unrelated keywords", "Use relevant keywords naturally", "Avoid all keywords", "Use only abbreviations"], answer: "Use relevant keywords naturally" },
  { question: "When listing experience, what order is preferred?", options: ["Random order", "Reverse chronological", "Alphabetical by company", "Shortest role first"], answer: "Reverse chronological" },
  { question: "Which line is most effective?", options: ["Worked on many tasks", "Reduced processing time by 28% through workflow redesign", "Responsible for duties", "Helped team"], answer: "Reduced processing time by 28% through workflow redesign" },
  { question: "What should each project bullet include?", options: ["Only project title", "Action, tool/method, measurable outcome", "Only team size", "Only timeline"], answer: "Action, tool/method, measurable outcome" },
  { question: "For ATS and recruiter readability, resume length should usually be:", options: ["1-2 pages focused and relevant", "5-6 pages for everyone", "Half page only", "No limit without structure"], answer: "1-2 pages focused and relevant" },
  { question: "Which practice improves interview readiness from resume content?", options: ["Memorize buzzwords", "Prepare stories for each key bullet", "Delete detailed bullets", "Avoid discussing outcomes"], answer: "Prepare stories for each key bullet" },
  { question: "What is a good way to present tools?", options: ["Mix randomly in paragraphs", "Group by category (lab/computation/analysis)", "Hide tools section", "Use only acronyms"], answer: "Group by category (lab/computation/analysis)" },
  { question: "If a role asks for communication, what supports it on resume?", options: ["No examples", "Mentoring/presentation/cross-team examples", "Only technical jargon", "Only certifications"], answer: "Mentoring/presentation/cross-team examples" },
  { question: "Which is best for ATS section heading?", options: ["Experience", "My Journey", "Cool Stuff", "Timeline Zone"], answer: "Experience" },
  { question: "What is the main reason to tailor resume per job?", options: ["Increase file size", "Improve relevance and ATS matching", "Add more colors", "Reduce achievements"], answer: "Improve relevance and ATS matching" },
  { question: "A resume bullet should ideally begin with:", options: ["Action verb", "Emoji", "Company slogan", "Random adjective"], answer: "Action verb" },
];

function detectResumeDomain(resumeText) {
  const text = String(resumeText || "");
  let best = { name: "general", score: 0 };
  for (const domain of DOMAIN_PATTERNS) {
    const score = domain.patterns.reduce((sum, pattern) => (
      sum + (pattern.test(text) ? 1 : 0)
    ), 0);
    if (score > best.score) best = { name: domain.name, score };
  }
  return best.name;
}

function detectResumeSkills(resumeText) {
  const text = String(resumeText || "");
  return SKILL_PATTERNS.filter((entry) =>
    entry.patterns.some((pattern) => pattern.test(text))
  ).map((entry) => entry.name);
}

function shuffleArray(input) {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function randomizeMcqs(mcqs) {
  return shuffleArray(mcqs).map((mcq) => ({
    ...mcq,
    options: shuffleArray(Array.isArray(mcq.options) ? mcq.options : []),
  }));
}

function normalizeMcqs(payload) {
  const list = Array.isArray(payload?.mcqs) ? payload.mcqs : [];
  const cleaned = [];
  const seen = new Set();

  for (const item of list) {
    const question = String(item?.question || "").trim();
    const options = Array.isArray(item?.options)
      ? item.options.map((opt) => String(opt || "").trim()).filter(Boolean)
      : [];
    const answer = String(item?.answer || "").trim();

    if (!question || seen.has(question)) continue;
    if (options.length < 2) continue;
    if (!answer || !options.includes(answer)) continue;

    cleaned.push({ question, options: options.slice(0, 4), answer });
    seen.add(question);
  }
  return cleaned;
}

function isSoftwareHeavyMcqSet(mcqs) {
  const softwarePattern = /\b(javascript|react|node|express|mongodb|sql|api|frontend|backend|mern|django|flask|java|python|c\+\+?)\b/i;
  const list = Array.isArray(mcqs) ? mcqs : [];
  if (!list.length) return false;
  let hits = 0;
  for (const mcq of list) {
    const text = `${mcq.question || ""} ${(mcq.options || []).join(" ")}`;
    if (softwarePattern.test(text)) hits += 1;
  }
  return (hits / list.length) >= 0.4;
}

function buildLocalResumeQuestions(resumeText, previousQuestions = []) {
  const selected = [];
  const seen = new Set();
  const domain = detectResumeDomain(resumeText);
  const skills = detectResumeSkills(resumeText);
  const previous = new Set(
    (Array.isArray(previousQuestions) ? previousQuestions : [])
      .map((q) => String(q || "").trim())
      .filter(Boolean)
  );

  const allCandidates = [];
  if (domain === "software") {
    for (const skill of skills) {
      const bank = SKILL_MCQ_BANK[skill] || [];
      for (const item of bank) {
        allCandidates.push(item);
      }
    }
    for (const item of DEFAULT_MCQ_SET) allCandidates.push(item);
  } else if (domain === "biology") {
    for (const item of BIOLOGY_MCQ_SET) allCandidates.push(item);
    for (const item of GENERAL_MCQ_SET) allCandidates.push(item);
  } else {
    for (const item of GENERAL_MCQ_SET) allCandidates.push(item);
  }
  while (allCandidates.length < 25) {
    allCandidates.push(...GENERAL_MCQ_SET);
  }

  const uniqueCandidates = [];
  for (const item of allCandidates) {
    if (seen.has(item.question)) continue;
    seen.add(item.question);
    uniqueCandidates.push(item);
  }

  const preferred = shuffleArray(
    uniqueCandidates.filter((item) => !previous.has(item.question))
  );
  const fallback = shuffleArray(
    uniqueCandidates.filter((item) => previous.has(item.question))
  );
  const orderedPool = [...preferred, ...fallback];

  for (const item of orderedPool) {
    if (selected.length >= 25) break;
    selected.push(item);
  }

  return {
    mcqs: randomizeMcqs(selected.slice(0, 25)),
    detectedDomain: domain,
    detectedSkills: domain === "software" ? skills : [domain],
  };
}

function uniqueArray(values, limit = 12) {
  const seen = new Set();
  const out = [];
  for (const item of values || []) {
    const val = String(item || "").trim();
    if (!val) continue;
    const key = val.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(val);
    if (out.length >= limit) break;
  }
  return out;
}

const GENERIC_JOB_KEYWORDS = new Set([
  "seeking", "skilled", "ideal", "candidate", "experience", "strong", "understanding",
  "principles", "manage", "design", "implement", "scalable", "secure", "highly", "available",
  "system", "systems", "role", "position", "team", "work", "working", "knowledge",
]);

function hasAny(text, patterns) {
  return patterns.some((pattern) => pattern.test(text));
}

function extractJobKeywords(jobDescription, jobTitle) {
  const raw = `${String(jobTitle || "")} ${String(jobDescription || "")}`.trim();
  if (!raw) return [];
  const baseTokens = tokenize(raw)
    .filter((token) => token.length >= 3)
    .filter((token) => !GENERIC_JOB_KEYWORDS.has(token));
  return uniqueArray(baseTokens, 30);
}

function buildAtsFallback(resumeText, jobDescription = "", jobTitle = "") {
  const text = String(resumeText || "");
  const lower = text.toLowerCase();
  const domain = detectResumeDomain(text);
  const jobDomain = detectResumeDomain(`${jobTitle} ${jobDescription}`);
  const hasJobContext = Boolean(String(jobTitle || "").trim() || String(jobDescription || "").trim());
  const domainAligned = !hasJobContext || jobDomain === "general" || domain === jobDomain;
  const hasEmail = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text);
  const hasPhone = /(\+\d{1,3}[\s-]?)?(\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{4})/.test(text);
  const hasLinkedin = /linkedin\.com\/in\//i.test(text);
  const hasGithub = /github\.com\//i.test(text);
  const hasContact = hasEmail && (hasPhone || hasLinkedin || hasGithub);

  const sectionChecks = {
    contact: hasContact,
    summary: hasAny(lower, [/\bsummary\b/, /\bprofile\b/, /\bobjective\b/]),
    experience: hasAny(lower, [/\bexperience\b/, /\bwork experience\b/, /\bemployment\b/]),
    projects: hasAny(lower, [/\bprojects?\b/, /\bpersonal projects?\b/]),
    skills: hasAny(lower, [/\bskills?\b/, /\btechnical skills?\b/, /\btech stack\b/]),
    education: hasAny(lower, [/\beducation\b/, /\bdegree\b/, /\buniversity\b/, /\bcollege\b/]),
  };

  const sectionScore = Object.values(sectionChecks).filter(Boolean).length * 7;
  const hasBullets = /(^|\n)\s*[-*]\s+\S+/m.test(text);
  const textLength = text.length;
  const lengthScore = textLength >= 500 && textLength <= 5500 ? 14 : textLength >= 300 ? 10 : 4;
  const formatScore = (hasBullets ? 6 : 2) + lengthScore;

  const impactRegex = /(\b\d{1,3}%\b|\b\d+\+\b|\b(increased|reduced|improved|optimized|saved)\b)/i;
  const impactScore = impactRegex.test(text) ? 15 : 6;

  const resumeKeywords = uniqueArray(
    tokenize(text)
      .filter((token) => token.length >= 4)
      .filter((token) => !["experience", "skills", "education", "project", "projects", "summary", "profile"].includes(token))
      .slice(0, 60),
    20
  );

  const jobKeywords = extractJobKeywords(jobDescription, jobTitle);
  const matched = [];
  const missing = [];
  if (jobKeywords.length) {
    for (const kw of jobKeywords) {
      if (lower.includes(kw.toLowerCase())) matched.push(kw);
      else missing.push(kw);
    }
  } else {
    matched.push(...resumeKeywords.slice(0, 12));
  }
  const matchedKeywords = uniqueArray(matched, 12);
  const missingKeywords = uniqueArray(missing, 12);

  const keywordScore = jobKeywords.length
    ? Math.round(Math.max(0, Math.min(25, (matchedKeywords.length / jobKeywords.length) * 25)))
    : Math.min(25, 14 + Math.floor(resumeKeywords.length / 2));

  const atsScore = Math.max(
    0,
    Math.min(
      100,
      Math.round(sectionScore + formatScore + impactScore + keywordScore - (domainAligned ? 0 : 10))
    )
  );

  const strengths = [];
  if (sectionChecks.experience) strengths.push("Work experience section is present.");
  if (sectionChecks.projects) strengths.push("Projects section helps showcase practical work.");
  if (impactScore >= 12) strengths.push("Resume includes measurable impact statements.");
  if (matchedKeywords.length >= 5) strengths.push("Good overlap with relevant role keywords.");
  if (!strengths.length) strengths.push("Resume includes core domain content.");

  const improvements = [];
  if (!domainAligned) {
    improvements.push(
      `Resume domain (${domain}) does not align with target job domain (${jobDomain}); tailor resume for this role.`
    );
  }
  if (!sectionChecks.summary) improvements.push("Add a 2-3 line professional summary tailored to the target role.");
  if (!sectionChecks.skills) improvements.push("Add a dedicated skills section grouped by core competencies and tools.");
  if (!sectionChecks.projects) improvements.push("Add project/research highlights with methods used and outcomes.");
  if (!hasBullets) improvements.push("Use bullet points for readability and ATS parsing consistency.");
  if (impactScore < 12) improvements.push("Add quantified achievements (sample size, percentage, throughput, time saved, impact).");
  if (missingKeywords.length) improvements.push("Include missing role keywords that match your real experience.");

  return {
    atsScore,
    summary:
      !domainAligned
        ? `Domain mismatch detected: resume appears ${domain} while target role appears ${jobDomain}. ATS fit is reduced until resume is tailored.`
        : atsScore >= 80
        ? "Strong ATS compatibility with clear sections and relevant keywords."
        : atsScore >= 60
          ? "Moderate ATS compatibility. Improve role-specific keywords and measurable impact."
          : "Low ATS compatibility. Add missing sections, improve structure, and align keywords.",
    strengths: uniqueArray(strengths, 6),
    improvements: uniqueArray(improvements, 8),
    keywordMatch: {
      matched: matchedKeywords,
      missing: missingKeywords,
    },
    sectionChecks,
    detectedDomain: domain,
    domainReport: {
      resumeDomain: domain,
      jobDomain: hasJobContext ? jobDomain : "not_provided",
      alignment: domainAligned ? "aligned" : "mismatch",
    },
  };
}

function normalizeAtsPayload(payload, fallback) {
  const safe = payload && typeof payload === "object" ? payload : {};
  const parsedScore = Number(safe.atsScore);
  const score = Number.isFinite(parsedScore)
    ? Math.round(Math.max(0, Math.min(100, parsedScore)))
    : fallback.atsScore;
  const sectionChecksRaw = safe.sectionChecks && typeof safe.sectionChecks === "object"
    ? safe.sectionChecks
    : {};

  return {
    atsScore: score,
    summary: String(safe.summary || fallback.summary || "").trim(),
    strengths: uniqueArray(
      Array.isArray(safe.strengths) ? safe.strengths : fallback.strengths,
      6
    ),
    improvements: uniqueArray(
      Array.isArray(safe.improvements) ? safe.improvements : fallback.improvements,
      8
    ),
    keywordMatch: {
      matched: uniqueArray(
        Array.isArray(safe.keywordMatch?.matched)
          ? safe.keywordMatch.matched
          : fallback.keywordMatch?.matched,
        12
      ),
      missing: uniqueArray(
        Array.isArray(safe.keywordMatch?.missing)
          ? safe.keywordMatch.missing
          : fallback.keywordMatch?.missing,
        12
      ),
    },
    sectionChecks: {
      contact: Boolean(
        sectionChecksRaw.contact ?? fallback.sectionChecks?.contact
      ),
      summary: Boolean(
        sectionChecksRaw.summary ?? fallback.sectionChecks?.summary
      ),
      experience: Boolean(
        sectionChecksRaw.experience ?? fallback.sectionChecks?.experience
      ),
      projects: Boolean(
        sectionChecksRaw.projects ?? fallback.sectionChecks?.projects
      ),
      skills: Boolean(
        sectionChecksRaw.skills ?? fallback.sectionChecks?.skills
      ),
      education: Boolean(
        sectionChecksRaw.education ?? fallback.sectionChecks?.education
      ),
    },
    detectedDomain: String(safe.detectedDomain || fallback.detectedDomain || "").trim(),
    domainReport: {
      resumeDomain: String(
        safe.domainReport?.resumeDomain || fallback.domainReport?.resumeDomain || ""
      ).trim(),
      jobDomain: String(
        safe.domainReport?.jobDomain || fallback.domainReport?.jobDomain || "not_provided"
      ).trim(),
      alignment: String(
        safe.domainReport?.alignment || fallback.domainReport?.alignment || "aligned"
      ).trim(),
    },
  };
}

function sanitizeAtsLine(text) {
  const raw = String(text || "").trim();
  if (!raw) return "";
  return raw
    .replace(/\b(always|never|guaranteed|perfect|best)\b/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function mergeAtsWithFallback(ai, fallback) {
  const safeAi = ai && typeof ai === "object" ? ai : {};
  const fallbackScore = Number(fallback?.atsScore || 0);
  const aiScore = Number(safeAi.atsScore);
  const maxDelta = 8;
  const mergedScore = Number.isFinite(aiScore)
    ? Math.max(0, Math.min(100, Math.round(Math.min(fallbackScore + maxDelta, Math.max(fallbackScore - maxDelta, aiScore)))))
    : fallbackScore;

  const mergedStrengths = uniqueArray(
    [
      ...(Array.isArray(fallback?.strengths) ? fallback.strengths : []),
      ...(Array.isArray(safeAi?.strengths) ? safeAi.strengths.map(sanitizeAtsLine) : []),
    ],
    6
  );

  const mergedImprovements = uniqueArray(
    [
      ...(Array.isArray(fallback?.improvements) ? fallback.improvements : []),
      ...(Array.isArray(safeAi?.improvements) ? safeAi.improvements.map(sanitizeAtsLine) : []),
    ],
    8
  );

  return {
    ...fallback,
    ...safeAi,
    atsScore: mergedScore,
    summary: sanitizeAtsLine(safeAi.summary) || fallback.summary,
    strengths: mergedStrengths.length ? mergedStrengths : fallback.strengths,
    improvements: mergedImprovements.length ? mergedImprovements : fallback.improvements,
    keywordMatch: {
      matched: Array.isArray(fallback?.keywordMatch?.matched) ? fallback.keywordMatch.matched : [],
      missing: Array.isArray(fallback?.keywordMatch?.missing) ? fallback.keywordMatch.missing : [],
    },
    sectionChecks: fallback.sectionChecks,
    detectedDomain: fallback.detectedDomain,
    domainReport: fallback.domainReport,
    analysisMode: "evidence_based",
  };
}

function isQuotaOrRateLimitError(err) {
  const status = Number(err?.status || 0);
  const code = String(err?.code || "").toLowerCase();
  const message = String(err?.message || "").toLowerCase();
  return (
    status === 429 ||
    code.includes("insufficient_quota") ||
    code.includes("rate_limit") ||
    message.includes("quota") ||
    message.includes("rate limit")
  );
}

const stopwords = new Set([
  "the", "a", "an", "and", "or", "but", "if", "then", "else", "to", "of", "in",
  "on", "for", "with", "is", "are", "was", "were", "be", "been", "it", "this",
  "that", "as", "at", "by", "from", "about", "into", "your", "you", "we", "our",
  "their", "they", "i", "me", "my", "can", "could", "should", "would", "will",
]);

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t && !stopwords.has(t));
}

function loadKnowledgeFile(filename) {
  const filePath = path.join(knowledgeDir, filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return raw
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);
}

const supportChunks = loadKnowledgeFile("support.md");
const plannerChunks = loadKnowledgeFile("planner.md");

function topChunks(query, chunks, limit = 3) {
  const qTokens = new Set(tokenize(query));
  const scored = chunks
    .map((chunk) => {
      const tokens = tokenize(chunk);
      let score = 0;
      for (const t of tokens) {
        if (qTokens.has(t)) score += 1;
      }
      return { chunk, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.chunk);

  return scored;
}

function buildContext(query, chunks) {
  const top = topChunks(query, chunks, 3);
  if (top.length === 0) return "";
  return `\nRelevant knowledge:\n${top.map((c) => `- ${c}`).join("\n")}\n`;
}

function normalizeExtractedText(text) {
  return String(text || "")
    .replace(/\r\n/g, "\n")
    .split("\0")
    .join(" ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const ALLOWED_MISTAKE_TYPES = new Set([
  "syntax_error",
  "logic_error",
  "edge_case_missed",
  "time_complexity",
  "space_complexity",
  "wrong_algorithm",
  "input_parsing",
  "off_by_one",
  "null_pointer",
  "infinite_loop",
]);

function detectMistakeTypeHeuristic({
  judgeStatus = "",
  judgeMessage = "",
  expectedOutput = "",
  userOutput = "",
}) {
  const status = String(judgeStatus || "").toLowerCase();
  const msg = String(judgeMessage || "").toLowerCase();
  const expected = String(expectedOutput || "");
  const output = String(userOutput || "");

  if (status.includes("compile")) return "syntax_error";
  if (status.includes("tle") || msg.includes("time limit")) return "time_complexity";
  if (status.includes("runtime") && (msg.includes("null") || msg.includes("none"))) {
    return "null_pointer";
  }
  if (status.includes("runtime") && (msg.includes("infinite") || msg.includes("hang"))) {
    return "infinite_loop";
  }
  if (status.includes("runtime") && (msg.includes("parse") || msg.includes("input"))) {
    return "input_parsing";
  }
  if (status.includes("wrong answer")) {
    if (expected.length && output.length && Math.abs(expected.length - output.length) <= 1) {
      return "off_by_one";
    }
    return "logic_error";
  }
  return "wrong_algorithm";
}

function normalizeMistakeCoachPayload(payload, fallbackSource = {}) {
  const fallbackType = detectMistakeTypeHeuristic(fallbackSource);
  const type = String(payload?.mistakeType || "").trim();
  const normalizedType = ALLOWED_MISTAKE_TYPES.has(type) ? type : fallbackType;
  const rootCause = String(payload?.rootCause || "").trim();
  const correctedApproach = Array.isArray(payload?.correctedApproach)
    ? payload.correctedApproach.map((item) => String(item || "").trim()).filter(Boolean)
    : [];
  const similarPracticeQuestions = Array.isArray(payload?.similarPracticeQuestions)
    ? payload.similarPracticeQuestions.map((item) => String(item || "").trim()).filter(Boolean)
    : [];
  const avoidChecklist = Array.isArray(payload?.avoidChecklist)
    ? payload.avoidChecklist.map((item) => String(item || "").trim()).filter(Boolean)
    : [];

  return {
    mistakeType: normalizedType,
    rootCause:
      rootCause ||
      "The current approach breaks on the failing test due to incorrect handling of problem constraints.",
    correctedApproach:
      correctedApproach.length > 0
        ? correctedApproach.slice(0, 6)
        : [
            "Re-read constraints and define the expected input/output contract.",
            "Walk through the failed test step-by-step and track variable updates.",
            "Refactor the algorithm to match constraints and validate on edge cases before submit.",
          ],
    similarPracticeQuestions:
      similarPracticeQuestions.length >= 2
        ? similarPracticeQuestions.slice(0, 2)
        : ["Two Sum", "Longest Substring Without Repeating Characters"],
    avoidChecklist:
      avoidChecklist.length > 0
        ? avoidChecklist.slice(0, 6)
        : [
            "Dry-run with the exact failing input before submitting.",
            "Add edge-case checks (empty input, limits, duplicates, boundaries).",
            "Validate complexity against constraints before final run.",
          ],
  };
}

function isLowQualityMistakeAnalysis(analysis) {
  if (!analysis) return true;
  const root = String(analysis.rootCause || "").trim();
  const approach = Array.isArray(analysis.correctedApproach) ? analysis.correctedApproach : [];
  const practice = Array.isArray(analysis.similarPracticeQuestions)
    ? analysis.similarPracticeQuestions
    : [];
  const checklist = Array.isArray(analysis.avoidChecklist) ? analysis.avoidChecklist : [];

  if (root.length < 60) return true;
  if (approach.length < 3) return true;
  if (practice.length < 2) return true;
  if (checklist.length < 3) return true;

  const genericSignals = [
    "check your logic",
    "handle edge cases",
    "optimize code",
    "review syntax",
  ];
  const rootLower = root.toLowerCase();
  if (genericSignals.some((signal) => rootLower.includes(signal))) return true;
  return false;
}

router.post("/resume-extract", upload.single("resume"), async (req, res) => {
  const file = req.file;
  if (!file) {
    return res.status(400).json({ error: "Resume file is required." });
  }

  try {
    const mime = String(file.mimetype || "").toLowerCase();
    const originalName = String(file.originalname || "");
    const lowerName = originalName.toLowerCase();
    let text = "";

    if (mime.includes("pdf") || lowerName.endsWith(".pdf")) {
      if (typeof pdfParse === "function") {
        const parsed = await pdfParse(file.buffer);
        text = parsed?.text || "";
      } else if (typeof PDFParseClass === "function") {
        const parser = new PDFParseClass({ data: file.buffer });
        try {
          const parsed = await parser.getText();
          text = parsed?.text || "";
        } finally {
          await parser.destroy();
        }
      } else {
        throw new Error("pdf-parse loader error");
      }
    } else if (
      mime.includes("wordprocessingml") ||
      lowerName.endsWith(".docx")
    ) {
      const parsed = await mammoth.extractRawText({ buffer: file.buffer });
      text = parsed?.value || "";
    } else if (
      mime.startsWith("text/") ||
      lowerName.endsWith(".txt") ||
      lowerName.endsWith(".md")
    ) {
      text = file.buffer.toString("utf-8");
    } else {
      return res.status(400).json({
        error: "Unsupported file type. Upload PDF, DOCX, TXT, or MD.",
      });
    }

    const cleaned = normalizeExtractedText(text);
    if (!cleaned) {
      return res.status(400).json({
        error: "Could not extract readable text from this file.",
      });
    }
    return res.json({ text: cleaned });
  } catch (err) {
    logger.error("AI resume-extract failed", { component: "aiRoutes", error: err?.message || err });
    return res.status(500).json({ error: "Failed to extract text from resume." });
  }
});

router.post("/support", async (req, res) => {
  const { message } = req.body || {};
  if (!message || !message.trim()) {
    return res.status(400).json({ error: "Message is required." });
  }

  try {
    const context = buildContext(message.trim(), supportChunks);
    const reply = await callOllama([
      { role: "system", content: supportSystemPrompt + context },
      { role: "user", content: message.trim() },
    ]);
    res.json({ reply });
  } catch (err) {
    logger.error("AI support failed", { component: "aiRoutes", error: err?.message || err });
    res.status(err?.status || 500).json({
      error: err?.message || "LLM is unavailable. Check OPENAI_API_KEY or model.",
      code: err?.code || null,
    });
  }
});

router.post("/planner", async (req, res) => {
  const { goal } = req.body || {};
  if (!goal || !goal.trim()) {
    return res.status(400).json({ error: "Goal is required." });
  }

  try {
    const context = buildContext(goal.trim(), plannerChunks);
    const reply = await callOllama([
      { role: "system", content: plannerSystemPrompt + context },
      { role: "user", content: goal.trim() },
    ]);
    res.json({ reply });
  } catch (err) {
    logger.error("AI planner failed", { component: "aiRoutes", error: err?.message || err });
    res.status(err?.status || 500).json({
      error: err?.message || "LLM is unavailable. Check OPENAI_API_KEY or model.",
      code: err?.code || null,
    });
  }
});

router.post("/debug", async (req, res) => {
  const { problem, code, language, results } = req.body || {};
  if (!problem || !code || !language) {
    return res.status(400).json({ error: "problem, code, and language are required." });
  }

  try {
    const context = buildContext(problem, plannerChunks);
    const reply = await callOllama([
      { role: "system", content: debugSystemPrompt + context },
      {
        role: "user",
        content:
          `Problem:\n${problem}\n\nLanguage: ${language}\n\nCode:\n${code}\n\n` +
          `Test Results:\n${results || "No results provided."}`,
      },
    ]);
    const fixedCode = extractCode(reply);
    res.json({ reply, fixedCode });
  } catch (err) {
    logger.error("AI debug failed", { component: "aiRoutes", error: err?.message || err });
    res.status(err?.status || 500).json({
      error: err?.message || "LLM is unavailable. Check OPENAI_API_KEY or model.",
      code: err?.code || null,
    });
  }
});

router.post("/explain", async (req, res) => {
  const { problem, code, language } = req.body || {};
  if (!problem || !code || !language) {
    return res.status(400).json({ error: "problem, code, and language are required." });
  }

  try {
    const reply = await callOllama([
      { role: "system", content: explainSystemPrompt },
      {
        role: "user",
        content:
          `Problem:\n${problem}\n\nLanguage: ${language}\n\nCode:\n${code}\n\n` +
          "Explain the solution with: Summary, Approach, Complexity, Edge Cases.",
      },
    ]);
    res.json({ reply });
  } catch (err) {
    logger.error("AI explain failed", { component: "aiRoutes", error: err?.message || err });
    res.status(err?.status || 500).json({
      error: err?.message || "LLM is unavailable. Check OPENAI_API_KEY or model.",
      code: err?.code || null,
    });
  }
});

router.post("/mistake-coach", async (req, res) => {
  const {
    problemTitle,
    problemDescription,
    expectedSolutionSummary,
    programmingLanguage,
    userCode,
    judgeStatus,
    failedInput,
    expectedOutput,
    userOutput,
    judgeMessage,
    strict,
  } = req.body || {};

  if (!problemTitle || !programmingLanguage || !userCode || !judgeStatus) {
    return res.status(400).json({
      error: "problemTitle, programmingLanguage, userCode, and judgeStatus are required.",
    });
  }

  const context = {
    problemTitle: String(problemTitle || ""),
    problemDescription: String(problemDescription || ""),
    expectedSolutionSummary: String(expectedSolutionSummary || ""),
    programmingLanguage: String(programmingLanguage || ""),
    userCode: String(userCode || ""),
    judgeStatus: String(judgeStatus || ""),
    failedInput: String(failedInput || ""),
    expectedOutput: String(expectedOutput || ""),
    userOutput: String(userOutput || ""),
    judgeMessage: String(judgeMessage || ""),
    strict: Boolean(strict),
  };

  const userPrompt =
    `Problem Title:\n${context.problemTitle}\n\n` +
    `Problem Summary:\n${context.problemDescription}\n\n` +
    `Expected Algorithm/Approach Summary:\n${context.expectedSolutionSummary}\n\n` +
    `User Code (${context.programmingLanguage}):\n${context.userCode}\n\n` +
    "Judge Feedback:\n" +
    `- Status: ${context.judgeStatus}\n` +
    `- Failed Input: ${context.failedInput}\n` +
    `- Expected Output: ${context.expectedOutput}\n` +
    `- User Output: ${context.userOutput}\n` +
    `- Judge Message: ${context.judgeMessage}\n\n` +
    "Return JSON only.";

  try {
    const reply = await callOllama([
      { role: "system", content: mistakeCoachSystemPrompt },
      { role: "user", content: userPrompt },
    ]);
    const parsed = extractJson(reply) || {};
    let normalized = normalizeMistakeCoachPayload(parsed, {
      judgeStatus: context.judgeStatus,
      judgeMessage: context.judgeMessage,
      expectedOutput: context.expectedOutput,
      userOutput: context.userOutput,
    });

    if (context.strict || isLowQualityMistakeAnalysis(normalized)) {
      try {
        const strictReply = await callOllama([
          { role: "system", content: mistakeCoachStrictSystemPrompt },
          {
            role: "user",
            content:
              `${userPrompt}\n\n` +
              `First draft JSON (improve if weak):\n${JSON.stringify(normalized)}`,
          },
        ]);
        const strictParsed = extractJson(strictReply) || {};
        normalized = normalizeMistakeCoachPayload(strictParsed, {
          judgeStatus: context.judgeStatus,
          judgeMessage: context.judgeMessage,
          expectedOutput: context.expectedOutput,
          userOutput: context.userOutput,
        });
      } catch {
        // Ignore strict retry failures and keep normalized fallback.
      }
    }
    return res.json(normalized);
  } catch (err) {
    logger.error("AI mistake-coach failed", { component: "aiRoutes", error: err?.message || err });
    const normalized = normalizeMistakeCoachPayload({}, {
      judgeStatus: context.judgeStatus,
      judgeMessage: context.judgeMessage,
      expectedOutput: context.expectedOutput,
      userOutput: context.userOutput,
    });
    return res.json(normalized);
  }
});

router.post("/resume-questions", async (req, res) => {
  const resumeText = String(req.body?.resumeText || req.body?.resume || "").trim();
  const detectedDomain = detectResumeDomain(resumeText);
  const previousQuestions = Array.isArray(req.body?.previousQuestions)
    ? req.body.previousQuestions
    : [];
  if (!resumeText) {
    return res.status(400).json({ error: "resumeText is required." });
  }

  try {
    const userPrompt =
      "Analyze the resume and output strict JSON only.\n" +
      "Output format:\n" +
      "{\n" +
      '  "mcqs": [\n' +
      '    { "question": "...", "options": ["...", "...", "...", "..."], "answer": "..." }\n' +
      "  ]\n" +
      "}\n\n" +
      "Rules:\n" +
      "- Exactly 25 MCQs total.\n" +
      `- Resume domain detected: ${detectedDomain}.\n` +
      "- Questions must align with the detected domain and resume content. Avoid software-only questions unless resume is software-focused.\n" +
      "- Return varied questions across attempts and avoid repeating previous questions when possible.\n" +
      "- JSON only.\n\n" +
      `Previous questions to avoid:\n${JSON.stringify(previousQuestions)}\n\n` +
      `Resume:\n"""${resumeText}"""`;

    const reply = await callOllama([
      { role: "system", content: resumeQuestionSystemPrompt },
      { role: "user", content: userPrompt },
    ]);

    const parsed = extractJson(reply);
    const normalized = normalizeMcqs(parsed || {});
    if (!normalized.length || (detectedDomain !== "software" && isSoftwareHeavyMcqSet(normalized))) {
      return res.json(buildLocalResumeQuestions(resumeText, previousQuestions));
    }

    const previousSet = new Set(
      previousQuestions.map((q) => String(q || "").trim()).filter(Boolean)
    );
    const fresh = normalized.filter((mcq) => !previousSet.has(mcq.question));
    const selected = fresh.slice(0, 25);

    if (selected.length < 25) {
      const usedQuestions = [
        ...previousSet,
        ...selected.map((mcq) => mcq.question),
      ];
      const local = buildLocalResumeQuestions(
        resumeText,
        usedQuestions
      );
      for (const item of local.mcqs) {
        if (selected.length >= 25) break;
        if (selected.some((existing) => existing.question === item.question)) continue;
        selected.push(item);
      }
    }

    return res.json({
      mcqs: randomizeMcqs(selected.slice(0, 25)),
      detectedDomain,
      detectedSkills: detectedDomain === "software" ? detectResumeSkills(resumeText) : [detectedDomain],
    });
  } catch (err) {
    logger.error("AI resume-questions failed", { component: "aiRoutes", error: err?.message || err });
    return res.json({
      ...buildLocalResumeQuestions(resumeText, previousQuestions),
      fallback: true,
      fallbackReason: isQuotaOrRateLimitError(err)
        ? "quota_or_rate_limit"
        : "provider_unavailable",
    });
  }
});

router.post("/resume-ats", async (req, res) => {
  const resumeText = String(req.body?.resumeText || req.body?.resume || "").trim();
  const jobTitle = String(req.body?.jobTitle || "").trim();
  const jobDescription = String(req.body?.jobDescription || "").trim();

  if (!resumeText) {
    return res.status(400).json({ error: "resumeText is required." });
  }

  const fallback = buildAtsFallback(resumeText, jobDescription, jobTitle);
  const userPrompt =
    "Analyze this resume for ATS compatibility and return JSON only.\n" +
    `Detected domain from resume: ${detectResumeDomain(resumeText)}\n` +
    `Target role: ${jobTitle || "Not specified"}\n` +
    `Job description (optional): ${jobDescription || "Not provided"}\n\n` +
    `Resume:\n"""${resumeText}"""`;

  try {
    const reply = await callOllama([
      { role: "system", content: atsResumeSystemPrompt },
      { role: "user", content: userPrompt },
    ]);
    const parsed = extractJson(reply);
    const normalized = normalizeAtsPayload(parsed, fallback);
    const merged = mergeAtsWithFallback(normalized, fallback);
    return res.json(merged);
  } catch (err) {
    logger.error("AI resume-ats failed", { component: "aiRoutes", error: err?.message || err });
    return res.json({
      ...fallback,
      analysisMode: "evidence_based",
      fallback: true,
      fallbackReason: isQuotaOrRateLimitError(err)
        ? "quota_or_rate_limit"
        : "provider_unavailable",
    });
  }
});

export default router;
