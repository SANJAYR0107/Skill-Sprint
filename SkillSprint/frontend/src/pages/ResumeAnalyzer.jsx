import { useEffect, useMemo, useState } from "react";
import axios from "../api/axios";
import "../styles/dashboard.css";

const LOCAL_MCQ_SET = [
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
];

const BIOLOGY_MCQ_SET = [
  { question: "What is the main purpose of PCR?", options: ["Protein sequencing", "DNA amplification", "Cell staining", "RNA translation"], answer: "DNA amplification" },
  { question: "Which organelle is primarily responsible for ATP production?", options: ["Golgi body", "Nucleus", "Mitochondrion", "Lysosome"], answer: "Mitochondrion" },
  { question: "ELISA is mainly used to detect:", options: ["Lipids", "Antigen-antibody interaction", "DNA mutation directly", "Cell wall thickness"], answer: "Antigen-antibody interaction" },
  { question: "Which technique separates DNA fragments by size?", options: ["Centrifugation", "Gel electrophoresis", "Titration", "Microscopy"], answer: "Gel electrophoresis" },
  { question: "A control group in an experiment is used to:", options: ["Increase sample size", "Benchmark against treatment effect", "Reduce reagent use", "Skip replication"], answer: "Benchmark against treatment effect" },
  { question: "What is the key purpose of replicates in experiments?", options: ["Reduce pipetting time", "Improve reliability", "Increase bias", "Avoid controls"], answer: "Improve reliability" },
  { question: "In DNA, adenine pairs with:", options: ["Guanine", "Uracil", "Thymine", "Cytosine"], answer: "Thymine" },
  { question: "What does centrifugation primarily separate based on?", options: ["Color", "Density", "pH only", "Odor"], answer: "Density" },
  { question: "Which biosafety level is common for routine non-pathogenic microbiology work?", options: ["BSL-1", "BSL-4", "BSL-3 only", "No biosafety needed"], answer: "BSL-1" },
  { question: "Why is calibration of pipettes important?", options: ["To reduce plastic waste", "To ensure volume accuracy", "To speed up mixing", "To avoid labeling"], answer: "To ensure volume accuracy" },
  { question: "A hypothesis in research should be:", options: ["Unclear and broad", "Testable and specific", "Always true", "Based only on opinion"], answer: "Testable and specific" },
  { question: "What is a common use of spectrophotometry in biology labs?", options: ["Measure absorbance/concentration", "Sterilize glassware", "Amplify DNA", "Count chromosomes directly"], answer: "Measure absorbance/concentration" },
  { question: "In cell culture, what is a common contamination risk?", options: ["Mycoplasma", "Only dust", "Font mismatch", "Low battery"], answer: "Mycoplasma" },
  { question: "Why are standard operating procedures (SOPs) important?", options: ["Increase ambiguity", "Ensure consistency and compliance", "Replace all training", "Avoid documentation"], answer: "Ensure consistency and compliance" },
  { question: "What is the role of a negative control?", options: ["Guarantee positive result", "Show baseline with no expected effect", "Increase mutation rate", "Replace sample"], answer: "Show baseline with no expected effect" },
];

const GENERAL_MCQ_SET = [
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

function shuffleArray(input) {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function detectResumeSkills(resumeText) {
  const text = String(resumeText || "");
  return SKILL_PATTERNS.filter((entry) =>
    entry.patterns.some((pattern) => pattern.test(text))
  ).map((entry) => entry.name);
}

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

function normalizeMcqs(payload) {
  const list = Array.isArray(payload?.mcqs) ? payload.mcqs : [];
  const seen = new Set();
  const cleaned = [];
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

function ensureSkillCoverage(mcqs, resumeText) {
  const domain = detectResumeDomain(resumeText);
  const skills = detectResumeSkills(resumeText);
  const unique = [];
  const seen = new Set();

  for (const item of mcqs) {
    if (seen.has(item.question)) continue;
    seen.add(item.question);
    unique.push(item);
  }

  const injected = [];
  if (domain === "software") {
    for (const skill of skills) {
      for (const item of SKILL_MCQ_BANK[skill] || []) {
        if (seen.has(item.question)) continue;
        injected.push(item);
        seen.add(item.question);
      }
    }
  } else if (domain === "biology") {
    for (const item of BIOLOGY_MCQ_SET) {
      if (seen.has(item.question)) continue;
      injected.push(item);
      seen.add(item.question);
    }
  } else {
    for (const item of GENERAL_MCQ_SET) {
      if (seen.has(item.question)) continue;
      injected.push(item);
      seen.add(item.question);
    }
  }

  const fallbackPool = domain === "software"
    ? [...LOCAL_MCQ_SET]
    : [...GENERAL_MCQ_SET, ...BIOLOGY_MCQ_SET];
  for (const item of fallbackPool) {
    if (seen.has(item.question)) continue;
    unique.push(item);
    seen.add(item.question);
    if (unique.length >= 25) break;
  }

  const finalList = [...injected, ...unique].slice(0, 25).map((item) => ({
    ...item,
    options: shuffleArray(item.options || []),
  }));

  return {
    mcqs: finalList,
    detectedSkills: domain === "software" ? skills : [domain],
    detectedDomain: domain,
  };
}

function buildLocalFallback(resumeText, previousQuestions = []) {
  const domain = detectResumeDomain(resumeText);
  const safePrevious = Array.isArray(previousQuestions) ? previousQuestions : [];
  const previousSet = new Set(
    safePrevious.map((q) => String(q || "").trim()).filter(Boolean)
  );
  const seen = new Set();
  const skills = detectResumeSkills(resumeText);
  const skillItems = [];
  if (domain === "software") {
    for (const skill of skills) {
      const bank = SKILL_MCQ_BANK[skill] || [];
      for (const item of bank) {
        if (seen.has(item.question)) continue;
        seen.add(item.question);
        skillItems.push(item);
      }
    }
  } else if (domain === "biology") {
    for (const item of BIOLOGY_MCQ_SET) {
      if (seen.has(item.question)) continue;
      seen.add(item.question);
      skillItems.push(item);
    }
  } else {
    for (const item of GENERAL_MCQ_SET) {
      if (seen.has(item.question)) continue;
      seen.add(item.question);
      skillItems.push(item);
    }
  }

  const genericItems = (domain === "software" ? LOCAL_MCQ_SET : [...GENERAL_MCQ_SET, ...BIOLOGY_MCQ_SET])
    .filter((item) => !seen.has(item.question));
  const bank = [...skillItems, ...genericItems];
  const fresh = bank.filter((item) => !previousSet.has(item.question));
  const ordered = [...shuffleArray(fresh), ...shuffleArray(bank)];
  const picked = [];
  const selected = new Set();
  for (const item of ordered) {
    if (picked.length >= 25) break;
    if (selected.has(item.question)) continue;
    selected.add(item.question);
    picked.push({
      ...item,
      options: shuffleArray(item.options || []),
    });
  }
  return {
    ...ensureSkillCoverage(picked, resumeText),
    fallback: true,
    fallbackReason: "frontend_local_fallback",
  };
}

export default function ResumeAnalyzer() {
  const HISTORY_LIMIT = 20;
  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  }, []);
  const historyStorageKey = useMemo(
    () => `resumeAnalyzerHistory:${user?.id || "guest"}`,
    [user?.id]
  );
  const [resumeText, setResumeText] = useState("");
  const [loading, setLoading] = useState(false);
  const [atsLoading, setAtsLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [atsResult, setAtsResult] = useState(null);
  const [fileName, setFileName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState([]);
  const liveDetectedDomain = useMemo(() => {
    if (result?.detectedDomain) return result.detectedDomain;
    if (atsResult?.detectedDomain) return atsResult.detectedDomain;
    if (resumeText.trim()) return detectResumeDomain(resumeText);
    return "";
  }, [result?.detectedDomain, atsResult?.detectedDomain, resumeText]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(historyStorageKey);
      const parsed = JSON.parse(raw || "[]");
      setHistory(Array.isArray(parsed) ? parsed : []);
    } catch {
      setHistory([]);
    }
  }, [historyStorageKey]);

  const readTextFile = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.readAsText(file);
    });

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setError("");
      let text = "";
      const formData = new FormData();
      formData.append("resume", file);

      try {
        const extractRes = await axios.post("/api/ai/resume-extract", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        text = String(extractRes.data?.text || "");
      } catch {
        text = await readTextFile(file);
      }

      setResumeText(text);
      setFileName(file.name);
    } catch {
      setError("Could not read this file. Please upload PDF, DOCX, or TXT.");
      setFileName("");
    }
  };

  const generate = async (previousQuestions = []) => {
    if (!resumeText.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    setSelectedAnswers({});
    setSubmitted(false);
    setScore(0);
    try {
      const res = await axios.post("/api/ai/resume-questions", {
        resumeText,
        previousQuestions,
      });
      const data = res.data || null;
      const normalized = normalizeMcqs(data || {});
      if (!normalized.length) {
        setResult(buildLocalFallback(resumeText, previousQuestions));
      } else {
        setResult({
          ...data,
          ...ensureSkillCoverage(normalized, resumeText),
        });
      }
    } catch {
      setResult(buildLocalFallback(resumeText, previousQuestions));
      setError("");
    } finally {
      setLoading(false);
    }
  };

  const checkAts = async () => {
    if (!resumeText.trim()) return;
    setAtsLoading(true);
    setError("");
    try {
      const res = await axios.post("/api/ai/resume-ats", {
        resumeText,
        jobTitle,
        jobDescription,
      });
      setAtsResult(res.data || null);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to run ATS checker");
      setAtsResult(null);
    } finally {
      setAtsLoading(false);
    }
  };

  const mcqs = Array.isArray(result?.mcqs) ? result.mcqs : [];

  const onSelectOption = (questionIndex, option) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionIndex]: option }));
  };

  const submitMcq = () => {
    if (!mcqs.length) return;
    let totalCorrect = 0;
    mcqs.forEach((mcq, index) => {
      if ((selectedAnswers[index] || "") === mcq.answer) {
        totalCorrect += 1;
      }
    });
    setScore(totalCorrect);
    setSubmitted(true);

    const historyItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString(),
      score: totalCorrect,
      totalQuestions: mcqs.length,
      fileName: fileName || "Pasted resume text",
      detectedSkills: Array.isArray(result?.detectedSkills) ? result.detectedSkills : [],
    };
    setHistory((prev) => {
      const next = [historyItem, ...prev].slice(0, HISTORY_LIMIT);
      localStorage.setItem(historyStorageKey, JSON.stringify(next));
      return next;
    });
  };

  const getQuestionState = (mcq, index) => {
    if (!submitted) return "pending";
    return (selectedAnswers[index] || "") === mcq.answer ? "correct" : "wrong";
  };

  const reattemptMcq = async () => {
    const previousQuestions = mcqs.map((item) => String(item?.question || "")).filter(Boolean);
    await generate(previousQuestions);
  };

  return (
    <div className="dashboard-wrapper resume-analyzer-page">
      <h1 className="resume-analyzer-title">RESUME ANALYZER</h1>
      <label className="resume-upload-label">Upload Resume</label>
      <input
        className="resume-file-input"
        type="file"
        accept=".pdf,.docx,.txt,.md,text/plain,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={handleFileUpload}
      />
      {fileName && <p className="resume-file-meta">Loaded: {fileName}</p>}
      <textarea
        className="planner-input"
        placeholder="Paste resume text here..."
        value={resumeText}
        onChange={(e) => setResumeText(e.target.value)}
        rows={12}
      />
      <button className="resume-generate-btn" type="button" onClick={() => generate()} disabled={loading}>
        {loading ? "Generating..." : "RESUME ANALYZER"}
      </button>
      {liveDetectedDomain && (
        <div className="resume-domain-wrap">
          <span className={`resume-domain-pill ${liveDetectedDomain}`}>
            Detected Domain: {liveDetectedDomain}
          </span>
        </div>
      )}
      <div className="plan-box resume-ats-config">
        <h2 className="resume-history-title">ATS Resume Checker</h2>
        <input
          type="text"
          className="planner-input"
          placeholder="Target role (e.g., Full Stack Developer)"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
        />
        <textarea
          className="planner-input"
          placeholder="Paste job description for better keyword matching (optional)"
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          rows={5}
        />
        <button
          className="resume-submit-btn resume-ats-btn"
          type="button"
          onClick={checkAts}
          disabled={atsLoading}
        >
          {atsLoading ? "Checking..." : "Check ATS Score"}
        </button>
      </div>
      {error && <p className="resume-error">Error: {error}</p>}
      {atsResult && (
        <div className="plan-box resume-ats-result">
          <div className="resume-ats-head">
            <h2 className="resume-history-title">ATS Result</h2>
            <div className="resume-ats-head-right">
              {atsResult.analysisMode === "evidence_based" && (
                <span className="resume-ats-mode">Evidence-based</span>
              )}
              <p className="resume-ats-score">{atsResult.atsScore}/100</p>
            </div>
          </div>
          {atsResult.domainReport?.alignment === "mismatch" && (
            <p className="resume-domain-mismatch">
              Domain mismatch: Resume looks like <strong>{atsResult.domainReport?.resumeDomain}</strong>,
              but target job looks like <strong>{atsResult.domainReport?.jobDomain}</strong>.
              Tailor resume to the target role for a fair ATS fit score.
            </p>
          )}
          {atsResult.summary && <p className="resume-fallback-note">{atsResult.summary}</p>}
          <div className="resume-ats-grid">
            <div className="resume-ats-card">
              <h3>Strengths</h3>
              <ul>
                {(atsResult.strengths || []).map((item, index) => (
                  <li key={`ats-strength-${index}`}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="resume-ats-card">
              <h3>Improvements</h3>
              <ul>
                {(atsResult.improvements || []).map((item, index) => (
                  <li key={`ats-improvement-${index}`}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="resume-ats-card">
              <h3>Matched Keywords</h3>
              <p className="resume-ats-keywords">
                {Array.isArray(atsResult.keywordMatch?.matched) &&
                atsResult.keywordMatch.matched.length
                  ? atsResult.keywordMatch.matched.join(", ")
                  : "No strong keyword matches found yet."}
              </p>
            </div>
            <div className="resume-ats-card">
              <h3>Missing Keywords</h3>
              <p className="resume-ats-keywords">
                {Array.isArray(atsResult.keywordMatch?.missing) &&
                atsResult.keywordMatch.missing.length
                  ? atsResult.keywordMatch.missing.join(", ")
                  : "No obvious missing keywords."}
              </p>
            </div>
          </div>
          <div className="resume-ats-sections">
            {Object.entries(atsResult.sectionChecks || {}).map(([key, ok]) => (
              <span key={`section-${key}`} className={`resume-section-pill ${ok ? "ok" : "miss"}`}>
                {key}: {ok ? "Yes" : "No"}
              </span>
            ))}
          </div>
        </div>
      )}
      {mcqs.length > 0 && (
        <div className="plan-box resume-quiz-wrap">
          <h2 className="resume-quiz-title">MCQ Test</h2>
          {result?.fallback && (
            <p className="resume-fallback-note">
              Resume analyzed in local fallback mode
              {Array.isArray(result?.detectedSkills) && result.detectedSkills.length
                ? ` (${result.detectedSkills.join(", ")})`
                : ""}.
            </p>
          )}
          {!result?.fallback && (
            <p className="resume-fallback-note">
              Detected profile:{" "}
              {Array.isArray(result?.detectedSkills) && result.detectedSkills.length
                ? result.detectedSkills.join(", ")
                : "None detected. Paste plain resume text for better analysis."}
            </p>
          )}
          {mcqs.map((mcq, index) => (
            <div
              key={`mcq-${index}`}
              className={`resume-mcq-card ${submitted ? `is-${getQuestionState(mcq, index)}` : ""}`}
            >
              <p className="resume-mcq-question">
                {index + 1}. {mcq.question}
              </p>
              {(mcq.options || []).map((option, optionIndex) => (
                <label
                  key={`mcq-${index}-option-${optionIndex}`}
                  className={`resume-mcq-option ${
                    selectedAnswers[index] === option ? "selected" : ""
                  } ${
                    submitted && option === mcq.answer ? "correct-option" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name={`mcq-${index}`}
                    value={option}
                    checked={selectedAnswers[index] === option}
                    onChange={() => onSelectOption(index, option)}
                    disabled={submitted}
                    className="resume-mcq-radio"
                  />
                  {option}
                </label>
              ))}

              {submitted && (
                <div className="resume-mcq-feedback">
                  <span
                    className={`resume-mcq-badge ${
                      getQuestionState(mcq, index) === "correct" ? "ok" : "fail"
                    }`}
                  >
                    {getQuestionState(mcq, index) === "correct" ? "Correct" : "Wrong"}
                  </span>
                  <span className="resume-correct-answer">
                    Correct answer: {mcq.answer}
                  </span>
                </div>
              )}
            </div>
          ))}

          {!submitted && (
            <button className="resume-submit-btn" type="button" onClick={submitMcq}>
              Submit MCQ
            </button>
          )}

          {submitted && (
            <div className="resume-result-actions">
              <p className="resume-score">
                You scored {score}/{mcqs.length}
              </p>
              <button
                className="resume-submit-btn resume-reattempt-btn"
                type="button"
                onClick={reattemptMcq}
                disabled={loading}
              >
                {loading ? "Generating..." : "Reattempt MCQ"}
              </button>
            </div>
          )}
        </div>
      )}

      {result && mcqs.length === 0 && (
        <div className="plan-box resume-raw-wrap">
          <pre className="resume-raw-json">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}

      {history.length > 0 && (
        <div className="plan-box resume-history-wrap">
          <h2 className="resume-history-title">Analysis History</h2>
          <div className="resume-history-list">
            {history.map((item) => (
              <div key={item.id} className="resume-history-item">
                <p className="resume-history-score">
                  Score: {item.score}/{item.totalQuestions}
                </p>
                <p className="resume-history-file">{item.fileName}</p>
                {Array.isArray(item.detectedSkills) && item.detectedSkills.length > 0 && (
                  <p className="resume-history-skills">
                    Skills: {item.detectedSkills.join(", ")}
                  </p>
                )}
                <p className="resume-history-date">
                  {new Date(item.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
