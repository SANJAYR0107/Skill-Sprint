import { getSignatureForProblem } from "./problemSignatures.js";

const hasMain = (language, source = "") => {
  const code = String(source);
  if (language === "python") {
    return /__name__\s*==\s*["']__main__["']/.test(code) || /def\s+main\s*\(/.test(code);
  }
  if (language === "java") {
    return /public\s+static\s+void\s+main\s*\(/.test(code) || /class\s+Main\b/.test(code);
  }
  if (language === "cpp" || language === "c") {
    return /\bint\s+main\s*\(/.test(code);
  }
  return false;
};

const normalizeLang = (language) => {
  const lower = String(language || "").toLowerCase();
  if (lower === "c++") return "cpp";
  return lower;
};

const extractParamName = (param) => {
  const clean = String(param || "").replace(/\s+/g, " ").trim();
  if (!clean) return null;
  const tokens = clean.split(" ");
  const last = tokens[tokens.length - 1] || "";
  return last.replace(/[*&[\]]/g, "").trim() || null;
};

const extractParamType = (param) => {
  const clean = String(param || "").replace(/\s+/g, " ").trim();
  if (!clean) return null;
  const tokens = clean.split(" ");
  if (tokens.length === 1) return clean;
  const name = tokens[tokens.length - 1];
  const index = clean.lastIndexOf(name);
  if (index === -1) return clean;
  return `${clean.slice(0, index)}${clean.slice(index + name.length)}`.trim();
};

const normalizeType = (type = "") => {
  const t = String(type).replace(/\s+/g, "").toLowerCase();
  if (!t) return "unknown";
  if (t.includes("listnode")) return "listNode";
  if (t.includes("treenode")) return "treeNode";
  if (t.includes("node")) return "node";
  if (t.includes("vector<vector<int>>") || t.includes("int[][]")) return "intMatrix";
  if (t.includes("vector<int>") || t.includes("int[]") || t.includes("int*"))
    return "intArray";
  if (t.includes("string") || t.includes("char*")) return "string";
  if (t.includes("bool")) return "bool";
  if (t.includes("double") || t.includes("float")) return "float";
  if (t.includes("long")) return "long";
  if (t.includes("int")) return "int";
  return "unknown";
};

const FORBIDDEN_KINDS = new Set(["treeNode", "node"]);
const SUPPORTED_KINDS = {
  python: new Set([
    "int",
    "long",
    "float",
    "bool",
    "string",
    "intArray",
    "intMatrix",
    "listNode",
    "unknown",
  ]),
  java: new Set([
    "int",
    "long",
    "float",
    "bool",
    "string",
    "intArray",
    "intMatrix",
    "listNode",
  ]),
  cpp: new Set(["int", "long", "float", "bool", "string", "intArray", "intMatrix"]),
  c: new Set(["int", "intArray"]),
};

const hasUnsupportedKinds = (signature, lang) => {
  const allowed = SUPPORTED_KINDS[lang];
  if (!allowed) return false;
  const kinds = Array.isArray(signature?.kinds) ? signature.kinds : [];
  return kinds.some((kind) => !allowed.has(kind));
};

const buildUnsupportedMessage = (lang) =>
  `Auto-wrapper supports primitives, int arrays/matrices, and linked lists (Python/Java) for ${lang}. ` +
  `Please provide a full program with stdin/stdout for this problem.`;

const splitParamsLoose = (paramList = "") =>
  String(paramList)
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

const inferPythonSignatureFromSource = (source = "") => {
  const classMatch =
    source.match(/class\s+Solution\b[\s\S]*?(?:\n\s*def\s+[a-zA-Z_][a-zA-Z0-9_]*\s*\([^)]*\)\s*:)+/m) ||
    null;
  const scope = classMatch ? classMatch[0] : source;
  const regex = /^\s*def\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(([^)]*)\)\s*:/gm;
  let match;
  while ((match = regex.exec(scope))) {
    const name = match[1];
    if (name === "__init__") continue;
    const rawParams = splitParamsLoose(match[2]).filter((p) => !/^self\b/.test(p));
    const params = rawParams.map((p) => p.split(":")[0].split("=")[0].trim()).filter(Boolean);
    const kinds = rawParams.map((p) => {
      const name = p.split(":")[0].split("=")[0].trim().toLowerCase();
      const annotation = (p.split(":")[1] || "").toLowerCase();
      if (annotation.includes("listnode")) return "listNode";
      if (annotation.includes("treenode")) return "treeNode";
      if (annotation.includes("list[int]")) return "intArray";
      if (/^(head|list1|list2|l1|l2)$/.test(name)) return "listNode";
      return "unknown";
    });
    return { name, params, kinds };
  }
  return null;
};

const inferJavaSignatureFromSource = (source = "") => {
  const classMatch = source.match(/class\s+Solution\b[\s\S]*$/m);
  const scope = classMatch ? classMatch[0] : source;
  const regex = new RegExp(
    String.raw`(?:public|private|protected)?\s*(?:static\s+)?[A-Za-z0-9_<>\[\], ?]+\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(([^)]*)\)\s*\{`,
    "gm"
  );
  let match;
  while ((match = regex.exec(scope))) {
    const name = match[1];
    if (name === "Solution") continue;
    const rawParams = splitParamsLoose(match[2]);
    const params = rawParams.map(extractParamName).filter(Boolean);
    const kinds = rawParams.map(extractParamType).map(normalizeType);
    return { name, params, kinds };
  }
  return null;
};

const getEffectiveSignature = ({ lang, source, signature }) => {
  if (lang === "python") {
    if (signature?.name && signature.name !== "__init__") return signature;
    return inferPythonSignatureFromSource(source) || signature;
  }
  if (lang === "java") {
    if (signature?.name && signature.name !== "ListNode" && signature.name !== "TreeNode") {
      return signature;
    }
    return inferJavaSignatureFromSource(source) || signature;
  }
  return signature;
};

const wrapPython = ({ source, signature }) => {
  const fnName = signature?.name;
  const params = Array.isArray(signature?.params) ? signature.params : [];
  if (!fnName) return { ok: false, error: "Cannot infer function name for wrapper." };
  const argsList = params.map((_, idx) => `args[${idx}]`).join(", ");

  const wrapper = `
import sys, json, ast
${/class\s+ListNode\b/.test(source) ? "" : `
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
`}

def _sp_split_top_level(s):
    parts = []
    buf = ""
    depth = 0
    in_str = None
    escape = False
    for ch in s:
        if in_str:
            buf += ch
            if escape:
                escape = False
            elif ch == "\\\\":  # escape
                escape = True
            elif ch == in_str:
                in_str = None
            continue
        if ch in ('"', "'"):
            in_str = ch
            buf += ch
            continue
        if ch in "[{(":
            depth += 1
        elif ch in "]})":
            depth = max(0, depth - 1)
        if ch == "," and depth == 0:
            if buf.strip():
                parts.append(buf.strip())
            buf = ""
            continue
        buf += ch
    if buf.strip():
        parts.append(buf.strip())
    return parts

def _sp_parse_values(text):
    if not text:
        return []
    parts = _sp_split_top_level(text)
    values = []
    for part in parts:
        if "=" in part:
            part = part.split("=", 1)[1].strip()
        part = part.replace("null", "None").replace("true", "True").replace("false", "False")
        try:
            values.append(ast.literal_eval(part))
        except Exception:
            values.append(part.strip().strip('"').strip("'"))
    return values

def _sp_format(val):
    if hasattr(val, "val") and hasattr(val, "next"):
        out = []
        cur = val
        guard = 0
        while cur is not None and guard < 100000:
            out.append(cur.val)
            cur = cur.next
            guard += 1
        return json.dumps(out, separators=(",", ":"))
    if isinstance(val, (list, tuple, dict)):
        return json.dumps(val, separators=(",", ":"))
    if isinstance(val, bool):
        return "true" if val else "false"
    if val is None:
        return "null"
    return str(val)

def _sp_find_callable():
    if "Solution" in globals():
        try:
            return getattr(Solution(), "${fnName}")
        except Exception:
            pass
    return globals().get("${fnName}")

def _sp_main():
    raw = sys.stdin.read().strip()
    values = _sp_parse_values(raw)
    fn = _sp_find_callable()
    if fn is None:
        raise Exception("Function ${fnName} not found")
    args = []
    for i in range(${params.length}):
        kind = "${(signature?.kinds || []).join(",")}".split(",")[i] if i < ${params.length} else "unknown"
        val = values[i] if i < len(values) else None
        if kind == "listNode":
            if isinstance(val, list):
                dummy = ListNode(0)
                cur = dummy
                for item in val:
                    cur.next = ListNode(item)
                    cur = cur.next
                val = dummy.next
            elif val is None:
                val = None
        args.append(val)
    result = fn(${argsList})
    sys.stdout.write(_sp_format(result))

if __name__ == "__main__":
    _sp_main()
`;

  return { ok: true, source: `${source}\n${wrapper}` };
};

const wrapCpp = ({ source, signature }) => {
  const fnName = signature?.name;
  const params = Array.isArray(signature?.params) ? signature.params : [];
  const kinds = Array.isArray(signature?.kinds) ? signature.kinds : [];
  if (!fnName) return { ok: false, error: "Cannot infer function name for wrapper." };

  const needsSolution = /class\s+Solution\b/.test(source);
  const callPrefix = needsSolution ? "Solution sol;\n    " : "";
  const callTarget = needsSolution ? `sol.${fnName}` : fnName;

  const wrapper = `
#include <bits/stdc++.h>
using namespace std;

static vector<string> splitTopLevel(const string &s) {
    vector<string> parts;
    string buf;
    int depth = 0;
    bool inStr = false;
    char quote = 0;
    for (size_t i = 0; i < s.size(); i++) {
        char ch = s[i];
        if (inStr) {
            buf.push_back(ch);
            if (ch == quote) inStr = false;
            continue;
        }
        if (ch == '"') {
            inStr = true;
            quote = ch;
            buf.push_back(ch);
            continue;
        }
        if (ch == '[') depth++;
        if (ch == ']') depth = max(0, depth - 1);
        if (ch == ',' && depth == 0) {
            if (!buf.empty()) {
                parts.push_back(buf);
                buf.clear();
            }
            continue;
        }
        buf.push_back(ch);
    }
    if (!buf.empty()) parts.push_back(buf);
    return parts;
}

static string trim(string s) {
    size_t start = s.find_first_not_of(" \\n\\r\\t");
    size_t end = s.find_last_not_of(" \\n\\r\\t");
    if (start == string::npos) return "";
    return s.substr(start, end - start + 1);
}

static vector<int> parseIntArray(string s) {
    s = trim(s);
    if (!s.empty() && s[0] == '[') s = s.substr(1, s.size() - 2);
    vector<string> parts = splitTopLevel(s);
    vector<int> out;
    for (auto &p : parts) {
        string v = trim(p);
        if (v.empty()) continue;
        out.push_back(stoi(v));
    }
    return out;
}

static vector<vector<int>> parseIntMatrix(string s) {
    s = trim(s);
    if (!s.empty() && s[0] == '[') s = s.substr(1, s.size() - 2);
    vector<string> parts = splitTopLevel(s);
    vector<vector<int>> out;
    for (auto &p : parts) {
        string v = trim(p);
        out.push_back(parseIntArray(v));
    }
    return out;
}

static string parseString(string s) {
    s = trim(s);
    if (!s.empty() && s[0] == '"') {
        s = s.substr(1, s.size() - 2);
    }
    return s;
}

static string formatIntArray(const vector<int>& arr) {
    string out = "[";
    for (size_t i = 0; i < arr.size(); i++) {
        if (i) out += ",";
        out += to_string(arr[i]);
    }
    out += "]";
    return out;
}

static string formatIntMatrix(const vector<vector<int>>& arr) {
    string out = "[";
    for (size_t i = 0; i < arr.size(); i++) {
        if (i) out += ",";
        out += formatIntArray(arr[i]);
    }
    out += "]";
    return out;
}

template <typename T>
static string formatOutput(const T& value) {
    return to_string(value);
}

static string formatOutput(const string& value) {
    return value;
}

static string formatOutput(const bool& value) {
    return value ? "true" : "false";
}

static string formatOutput(const vector<int>& value) {
    return formatIntArray(value);
}

static string formatOutput(const vector<vector<int>>& value) {
    return formatIntMatrix(value);
}

int main() {
    string input((istreambuf_iterator<char>(cin)), istreambuf_iterator<char>());
    input = trim(input);
    vector<string> parts = splitTopLevel(input);
    vector<string> values;
    for (auto &part : parts) {
        auto eq = part.find('=');
        string val = (eq != string::npos) ? part.substr(eq + 1) : part;
        values.push_back(trim(val));
    }

    __SP_ARG_DECLS__
    ${callPrefix}auto result = ${callTarget}(__SP_ARGS__);
    cout << formatOutput(result);
    return 0;
}
`;

  const argDecls = [];
  const argNames = params.map((_, idx) => {
    const kind = kinds[idx] || "unknown";
    const name = `_sp_arg_${idx}`;
    if (kind === "intArray") {
      argDecls.push(`auto ${name} = parseIntArray(values[${idx}]);`);
    } else if (kind === "intMatrix") {
      argDecls.push(`auto ${name} = parseIntMatrix(values[${idx}]);`);
    } else if (kind === "string") {
      argDecls.push(`auto ${name} = parseString(values[${idx}]);`);
    } else if (kind === "bool") {
      argDecls.push(`auto ${name} = (values[${idx}] != "false" && values[${idx}] != "0");`);
    } else {
      argDecls.push(`auto ${name} = stoi(values[${idx}]);`);
    }
    return name;
  });
  const finalArgs = argNames.join(", ");
  const wrapped = wrapper
    .replace("__SP_ARG_DECLS__", argDecls.join("\n    "))
    .replace("__SP_ARGS__", finalArgs);

  return {
    ok: true,
    source: `${source}\n${wrapped}`,
  };
};

const wrapC = ({ source, signature }) => {
  const fnName = signature?.name;
  const params = Array.isArray(signature?.params) ? signature.params : [];
  const kinds = Array.isArray(signature?.kinds) ? signature.kinds : [];
  if (!fnName) return { ok: false, error: "Cannot infer function name for wrapper." };

  const wrapper = `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char *trim(char *s) {
    while (*s == ' ' || *s == '\\n' || *s == '\\r' || *s == '\\t') s++;
    char *end = s + strlen(s) - 1;
    while (end > s && (*end == ' ' || *end == '\\n' || *end == '\\r' || *end == '\\t')) *end-- = '\\0';
    return s;
}

static int parse_int(const char *s) { return atoi(s); }

static int *parse_int_array(const char *s, int *outSize) {
    const char *p = s;
    while (*p && *p != '[') p++;
    if (*p == '[') p++;
    int capacity = 8;
    int count = 0;
    int *arr = (int *)malloc(sizeof(int) * capacity);
    char buf[64];
    int bi = 0;
    while (*p && *p != ']') {
        if (*p == ',' || *p == ' ') {
            if (bi > 0) {
                buf[bi] = '\\0';
                if (count >= capacity) {
                    capacity *= 2;
                    arr = (int *)realloc(arr, sizeof(int) * capacity);
                }
                arr[count++] = atoi(buf);
                bi = 0;
            }
        } else {
            buf[bi++] = *p;
        }
        p++;
    }
    if (bi > 0) {
        buf[bi] = '\\0';
        if (count >= capacity) {
            capacity *= 2;
            arr = (int *)realloc(arr, sizeof(int) * capacity);
        }
        arr[count++] = atoi(buf);
    }
    *outSize = count;
    return arr;
}

static void print_int_array(int *arr, int size) {
    printf("[");
    for (int i = 0; i < size; i++) {
        if (i) printf(",");
        printf("%d", arr[i]);
    }
    printf("]");
}

int main() {
    char input[8192];
    size_t n = fread(input, 1, sizeof(input) - 1, stdin);
    input[n] = '\\0';
    char *text = trim(input);

    char *parts[8];
    int partCount = 0;
    int depth = 0;
    char *start = text;
    for (char *p = text; *p; p++) {
        if (*p == '[') depth++;
        else if (*p == ']') depth = depth > 0 ? depth - 1 : 0;
        if (*p == ',' && depth == 0) {
            *p = '\\0';
            parts[partCount++] = trim(start);
            start = p + 1;
        }
    }
    if (*start) parts[partCount++] = trim(start);

    // Extract values
    char *values[8];
    for (int i = 0; i < partCount; i++) {
        char *eq = strchr(parts[i], '=');
        values[i] = trim(eq ? (eq + 1) : parts[i]);
    }

    // Build args
    int argIndex = 0;
    int *nums = NULL;
    int numsSize = 0;
    int target = 0;
    int returnSize = 0;
    for (int i = 0; i < ${params.length}; i++) {
        const char *val = values[argIndex++];
        const char *kind = "${kinds.join(",")}";
        (void)kind;
    }
    // Best-effort mapping for common Two Sum signature.
    if (partCount >= 1) nums = parse_int_array(values[0], &numsSize);
    if (partCount >= 2) target = parse_int(values[1]);

    int *result = ${fnName}(nums, numsSize, target, &returnSize);
    print_int_array(result, returnSize);
    if (nums) free(nums);
    // Do not free result because many C solutions return static/internal buffers.
    return 0;
}
`;

  return { ok: true, source: `${source}\n${wrapper}` };
};

const wrapJava = ({ source, signature }) => {
  const fnName = signature?.name;
  const params = Array.isArray(signature?.params) ? signature.params : [];
  const kinds = Array.isArray(signature?.kinds) ? signature.kinds : [];
  if (!fnName) return { ok: false, error: "Cannot infer function name for wrapper." };
  if (!/class\s+Solution\b/.test(source)) {
    return { ok: false, error: "Java wrapper requires a class Solution with the method." };
  }

  const argBuilder = params.map((_, idx) => {
    const kind = kinds[idx] || "unknown";
    if (kind === "intArray") return `parseIntArray(values.get(${idx}))`;
    if (kind === "intMatrix") return `parseIntMatrix(values.get(${idx}))`;
    if (kind === "listNode") return `parseListNode(values.get(${idx}))`;
    if (kind === "string") return `parseString(values.get(${idx}))`;
    if (kind === "bool") return `parseBool(values.get(${idx}))`;
    return `Integer.parseInt(values.get(${idx}))`;
  });

  const wrapper = `
${/class\s+ListNode\b/.test(source) ? "" : `
class ListNode {
  int val;
  ListNode next;
  ListNode() {}
  ListNode(int val) { this.val = val; }
  ListNode(int val, ListNode next) { this.val = val; this.next = next; }
}
`}
class Main {
  static String trim(String s) {
    return s == null ? "" : s.trim();
  }

  static java.util.List<String> splitTopLevel(String s) {
    java.util.List<String> parts = new java.util.ArrayList<>();
    StringBuilder buf = new StringBuilder();
    int depth = 0;
    boolean inStr = false;
    char quote = 0;
    for (int i = 0; i < s.length(); i++) {
      char ch = s.charAt(i);
      if (inStr) {
        buf.append(ch);
        if (ch == quote) inStr = false;
        continue;
      }
      if (ch == '"') {
        inStr = true;
        quote = ch;
        buf.append(ch);
        continue;
      }
      if (ch == '[') depth++;
      if (ch == ']') depth = Math.max(0, depth - 1);
      if (ch == ',' && depth == 0) {
        parts.add(buf.toString());
        buf.setLength(0);
        continue;
      }
      buf.append(ch);
    }
    if (buf.length() > 0) parts.add(buf.toString());
    return parts;
  }

  static String parseString(String s) {
    s = trim(s);
    if (s.length() >= 2 && s.charAt(0) == 34 && s.charAt(s.length() - 1) == 34) {
      s = s.substring(1, s.length() - 1);
    }
    return s;
  }

  static int[] parseIntArray(String s) {
    s = trim(s);
    if (s.startsWith("[")) s = s.substring(1, s.length() - 1);
    java.util.List<String> parts = splitTopLevel(s);
    int[] arr = new int[parts.size()];
    for (int i = 0; i < parts.size(); i++) {
      arr[i] = Integer.parseInt(trim(parts.get(i)));
    }
    return arr;
  }

  static int[][] parseIntMatrix(String s) {
    s = trim(s);
    if (s.startsWith("[")) s = s.substring(1, s.length() - 1);
    java.util.List<String> parts = splitTopLevel(s);
    int[][] out = new int[parts.size()][];
    for (int i = 0; i < parts.size(); i++) {
      out[i] = parseIntArray(parts.get(i));
    }
    return out;
  }

  static boolean parseBool(String s) {
    s = trim(s).toLowerCase();
    return s.equals("true") || s.equals("1");
  }

  static ListNode parseListNode(String s) {
    int[] arr = parseIntArray(s);
    ListNode dummy = new ListNode(0);
    ListNode cur = dummy;
    for (int value : arr) {
      cur.next = new ListNode(value);
      cur = cur.next;
    }
    return dummy.next;
  }

  static String formatListNode(ListNode head) {
    StringBuilder sb = new StringBuilder();
    sb.append("[");
    ListNode cur = head;
    int guard = 0;
    while (cur != null && guard < 100000) {
      if (guard > 0) sb.append(",");
      sb.append(cur.val);
      cur = cur.next;
      guard++;
    }
    sb.append("]");
    return sb.toString();
  }

  static String formatIntArray(int[] arr) {
    StringBuilder sb = new StringBuilder();
    sb.append("[");
    for (int i = 0; i < arr.length; i++) {
      if (i > 0) sb.append(",");
      sb.append(arr[i]);
    }
    sb.append("]");
    return sb.toString();
  }

  static String formatIntMatrix(int[][] arr) {
    StringBuilder sb = new StringBuilder();
    sb.append("[");
    for (int i = 0; i < arr.length; i++) {
      if (i > 0) sb.append(",");
      sb.append(formatIntArray(arr[i]));
    }
    sb.append("]");
    return sb.toString();
  }

  public static void main(String[] args) throws Exception {
    String input = new String(System.in.readAllBytes()).trim();
    java.util.List<String> parts = splitTopLevel(input);
    java.util.List<String> values = new java.util.ArrayList<>();
    for (String part : parts) {
      int eq = part.indexOf('=');
      String val = eq >= 0 ? part.substring(eq + 1) : part;
      values.add(trim(val));
    }

    Solution sol = new Solution();
    Object result = sol.${fnName}(${argBuilder.join(", ")});

    if (result instanceof int[]) {
      System.out.print(formatIntArray((int[]) result));
    } else if (result instanceof ListNode) {
      System.out.print(formatListNode((ListNode) result));
    } else if (result instanceof int[][]) {
      System.out.print(formatIntMatrix((int[][]) result));
    } else if (result instanceof Boolean) {
      System.out.print(((Boolean) result) ? "true" : "false");
    } else {
      System.out.print(String.valueOf(result));
    }
  }
}
`;

  return { ok: true, source: `${source}\n${wrapper}` };
};

export const wrapSourceForJudge = ({ language, source, problemSlug }) => {
  const lang = normalizeLang(language);
  if (!problemSlug) return { ok: true, source };
  if (hasMain(lang, source)) return { ok: true, source };

  const signatures = getSignatureForProblem(problemSlug);
  const signature = getEffectiveSignature({
    lang,
    source,
    signature: signatures?.[lang],
  });
  if (!signature?.name) {
    return {
      ok: false,
      error: "No signature found for this problem. Please include a full program.",
    };
  }
  if (Array.isArray(signature?.kinds) && signature.kinds.some((kind) => FORBIDDEN_KINDS.has(kind))) {
    return {
      ok: false,
      error: "Auto-wrapper does not support tree/node structures yet.",
    };
  }
  if (lang !== "python" && hasUnsupportedKinds(signature, lang)) {
    return { ok: false, error: buildUnsupportedMessage(lang) };
  }

  if (lang === "python") return wrapPython({ source, signature });
  if (lang === "cpp") return wrapCpp({ source, signature });
  if (lang === "c") return wrapC({ source, signature });
  if (lang === "java") return wrapJava({ source, signature });

  return { ok: true, source };
};
