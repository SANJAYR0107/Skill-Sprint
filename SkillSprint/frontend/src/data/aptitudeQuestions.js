const TOTAL_SETS = 10;

const namesA = ["Aarav", "Diya", "Kiran", "Meera", "Rohan", "Isha", "Vikram", "Nisha", "Arjun", "Priya"];
const namesB = ["Kabir", "Neha", "Sohan", "Riya", "Dev", "Anya", "Harsh", "Tara", "Yash", "Maya"];

const synonyms = [
  ["meticulous", "careful"],
  ["concise", "brief"],
  ["robust", "strong"],
  ["diligent", "hardworking"],
  ["vivid", "clear"],
  ["humble", "modest"],
  ["rapid", "fast"],
  ["precise", "accurate"],
  ["frugal", "economical"],
  ["logical", "reasonable"],
];

const antonyms = [
  ["optimistic", "pessimistic"],
  ["expand", "shrink"],
  ["scarce", "abundant"],
  ["victory", "defeat"],
  ["accept", "reject"],
  ["permit", "forbid"],
  ["transparent", "opaque"],
  ["maximum", "minimum"],
  ["ancient", "modern"],
  ["rigid", "flexible"],
];

const ratioQuestion = (set) => {
  const a = 2 + set;
  const b = 3 + set;
  const total = (a + b) * 12;
  const first = (a * total) / (a + b);
  return {
    topic: "Quant",
    question: `A sum is divided in ratio ${a}:${b}. If total is ${total}, the first share is:`,
    options: [String(first - 6), String(first), String(first + 6), String(first + 12)],
    answer: 1,
  };
};

const quantTemplates = [
  (set) => {
    const speed = 36 + set * 2;
    const time = 4 + set;
    const distance = speed * time;
    return {
      topic: "Quant",
      question: `A car runs at ${speed} km/h for ${time} hours. Distance covered is:`,
      options: [`${distance - 30} km`, `${distance} km`, `${distance + 30} km`, `${distance + 60} km`],
      answer: 1,
    };
  },
  (set) => {
    const p = 2000 + set * 300;
    const r = 6 + set;
    const t = 2 + (set % 3);
    const si = Math.round((p * r * t) / 100);
    return {
      topic: "Quant",
      question: `Simple interest on Rs ${p} at ${r}% p.a. for ${t} years is:`,
      options: [`Rs ${si - 80}`, `Rs ${si}`, `Rs ${si + 80}`, `Rs ${si + 120}`],
      answer: 1,
    };
  },
  (set) => {
    const cp = 500 + set * 40;
    const gain = 10 + set;
    const sp = Math.round((cp * (100 + gain)) / 100);
    return {
      topic: "Quant",
      question: `If cost price is Rs ${cp} and gain is ${gain}%, selling price is:`,
      options: [`Rs ${sp - 20}`, `Rs ${sp}`, `Rs ${sp + 20}`, `Rs ${sp + 40}`],
      answer: 1,
    };
  },
  (set) => {
    const value = 18 + set * 2;
    const percent = 15 + set;
    const total = Math.round((value * 100) / percent);
    return {
      topic: "Quant",
      question: `${percent}% of a number is ${value}. The number is:`,
      options: [String(total - 10), String(total), String(total + 10), String(total + 20)],
      answer: 1,
    };
  },
  (set) => {
    const a = 12 + set;
    const b = 18 + set;
    const lcm = (a * b) / gcd(a, b);
    return {
      topic: "Quant",
      question: `Least common multiple of ${a} and ${b} is:`,
      options: [String(lcm - 6), String(lcm), String(lcm + 6), String(lcm + 12)],
      answer: 1,
    };
  },
  (set) => {
    const avg = 20 + set;
    const n = 8;
    const total = avg * n;
    const removed = 10 + set;
    const newAvg = (total - removed) / (n - 1);
    return {
      topic: "Quant",
      question: `Average of 8 numbers is ${avg}. If ${removed} is removed, new average is:`,
      options: [String(newAvg - 1), String(newAvg), String(newAvg + 1), String(newAvg + 2)],
      answer: 1,
    };
  },
  (set) => {
    const x = 2 + set;
    const y = 3 + set;
    const z = 4 + set;
    const total = (x + y + z) * 10;
    const third = (z * total) / (x + y + z);
    return {
      topic: "Quant",
      question: `A sum is split in ratio ${x}:${y}:${z}. If total is ${total}, largest share is:`,
      options: [String(third - 10), String(third), String(third + 10), String(third + 20)],
      answer: 1,
    };
  },
  (set) => {
    const workA = 10 + set;
    const workB = 15 + set;
    const rate = 1 / workA + 1 / workB;
    const days = Math.round(1 / rate);
    return {
      topic: "Quant",
      question: `A can finish work in ${workA} days and B in ${workB} days. Together they finish in about:`,
      options: [`${days - 1} days`, `${days} days`, `${days + 1} days`, `${days + 2} days`],
      answer: 1,
    };
  },
  (set) => {
    const n = 30 + set;
    const increase = 20;
    const faster = Math.round(n / (1 + increase / 100));
    return {
      topic: "Quant",
      question: `If B finishes a job in ${n} days and A is ${increase}% more efficient than B, A takes:`,
      options: [`${faster - 1} days`, `${faster} days`, `${faster + 1} days`, `${faster + 2} days`],
      answer: 1,
    };
  },
  (set) => {
    const p = 1000 + set * 100;
    const r = 10;
    const years = 2;
    const amount = Math.round(p * (1 + r / 100) ** years);
    return {
      topic: "Quant",
      question: `Compound amount on Rs ${p} at ${r}% for ${years} years is:`,
      options: [`Rs ${amount - 20}`, `Rs ${amount}`, `Rs ${amount + 20}`, `Rs ${amount + 40}`],
      answer: 1,
    };
  },
  ratioQuestion,
  (set) => {
    const x = 3 + set;
    const y = 5 + set;
    const z = 7 + set;
    const lhs = x * z;
    const rhs = y * y;
    return {
      topic: "Quant",
      question: `If a:b=${x}:${y} and b:c=${y}:${z}, then a:c is:`,
      options: [`${x}:${z}`, `${lhs}:${rhs}`, `${y}:${z}`, `${x + y}:${z + y}`],
      answer: 0,
    };
  },
  (set) => {
    const base = 25 + set;
    const percent = 40;
    const value = Math.round((base * percent) / 100);
    return {
      topic: "Quant",
      question: `${percent}% of ${base} equals:`,
      options: [String(value - 2), String(value), String(value + 2), String(value + 4)],
      answer: 1,
    };
  },
  (set) => {
    const n = 100 + set * 5;
    const x = 10 + set;
    const y = 20 + set;
    const value = n + x - y;
    return {
      topic: "Quant",
      question: `Compute: ${n} + ${x} - ${y} = ?`,
      options: [String(value - 2), String(value), String(value + 2), String(value + 4)],
      answer: 1,
    };
  },
  (set) => {
    const total = 60 + set * 4;
    const girlsPct = 35 + (set % 4) * 5;
    const boys = Math.round((total * (100 - girlsPct)) / 100);
    return {
      topic: "Quant",
      question: `A class has ${total} students. ${girlsPct}% are girls. Number of boys is:`,
      options: [String(boys - 2), String(boys), String(boys + 2), String(boys + 4)],
      answer: 1,
    };
  },
];

const logicalTemplates = [
  (set) => {
    const a = 2 + set;
    const b = a + (set + 3);
    const c = b + (set + 5);
    const d = c + (set + 7);
    const e = d + (set + 9);
    return {
      topic: "Logical",
      question: `Find next term: ${a}, ${b}, ${c}, ${d}, ${e}, ?`,
      options: [String(e + set + 8), String(e + set + 9), String(e + set + 10), String(e + set + 11)],
      answer: 1,
    };
  },
  (set) => {
    const n = 5 + (set % 5);
    const pairs = (n * (n - 1)) / 2;
    return {
      topic: "Logical",
      question: `In a team of ${n}, number of unique pairs is:`,
      options: [String(pairs - 1), String(pairs), String(pairs + 1), String(pairs + 2)],
      answer: 1,
    };
  },
  (set) => {
    const x = 100 + set * 3;
    const y = x + 22;
    const z = y + 22;
    return {
      topic: "Logical",
      question: `Odd one out: ${x}, ${y}, ${z}, ${z + 1}`,
      options: [String(x), String(y), String(z), String(z + 1)],
      answer: 3,
    };
  },
  (set) => {
    const n1 = 9 + set;
    const n2 = 4 + set;
    const sum = n1 + n2;
    return {
      topic: "Logical",
      question: `If ${n1} > ${n2} and ${n2} > ${set + 1}, then the largest number is:`,
      options: [String(n2), String(set + 1), String(n1), String(sum)],
      answer: 2,
    };
  },
  (set) => {
    const hour = 2 + (set % 9);
    const minute = 30;
    const angle = Math.abs(30 * hour - 5.5 * minute);
    return {
      topic: "Logical",
      question: `Clock angle at ${hour}:${minute} is:`,
      options: [`${angle - 15} degrees`, `${angle} degrees`, `${angle + 15} degrees`, `${angle + 30} degrees`],
      answer: 1,
    };
  },
  (set) => {
    const start = 3 + set;
    const seq = [start, start + 3, start + 8, start + 15];
    const next = start + 24;
    return {
      topic: "Logical",
      question: `Series: ${seq.join(", ")}, ?`,
      options: [String(next - 2), String(next), String(next + 2), String(next + 4)],
      answer: 1,
    };
  },
  (set) => {
    const n = 10 + set;
    const rev = String(n).split("").reverse().join("");
    return {
      topic: "Logical",
      question: `Mirror-like reversal of number ${n} is:`,
      options: [String(n), rev, String(Number(rev) + 1), String(Number(rev) + 2)],
      answer: 1,
    };
  },
  (set) => {
    const p = 2 + set;
    const q = 3 + set;
    const r = p * q;
    return {
      topic: "Logical",
      question: `If p=${p} and q=${q}, then p*q is:`,
      options: [String(r - 1), String(r), String(r + 1), String(r + 2)],
      answer: 1,
    };
  },
  (set) => {
    const word = namesA[set - 1].toUpperCase();
    const coded = word
      .split("")
      .map((ch) => String.fromCharCode(ch.charCodeAt(0) + 1))
      .join("");
    return {
      topic: "Logical",
      question: `If ${word} is coded by shifting each letter +1, code is:`,
      options: [coded, `${coded}A`, `${coded.slice(1)}${coded[0]}`, `${coded.slice(0, -1)}`],
      answer: 0,
    };
  },
  (set) => {
    const a = set + 2;
    const b = set + 4;
    const c = set + 6;
    return {
      topic: "Logical",
      question: `Complete pattern: ${a}, ${b}, ${c}, ?`,
      options: [String(c + 1), String(c + 2), String(c + 3), String(c + 4)],
      answer: 1,
    };
  },
  (set) => {
    const n = 3 + set;
    const square = n * n;
    return {
      topic: "Logical",
      question: `Square of ${n} is:`,
      options: [String(square - 1), String(square), String(square + 1), String(square + 2)],
      answer: 1,
    };
  },
  (set) => {
    const n = 4 + set;
    const cube = n * n * n;
    return {
      topic: "Logical",
      question: `Cube of ${n} is:`,
      options: [String(cube - 5), String(cube), String(cube + 5), String(cube + 10)],
      answer: 1,
    };
  },
  (set) => {
    const terms = [1 + set, 2 + set, 4 + set, 8 + set];
    const next = 16 + set;
    return {
      topic: "Logical",
      question: `Find next term: ${terms.join(", ")}, ?`,
      options: [String(next - 2), String(next), String(next + 2), String(next + 4)],
      answer: 1,
    };
  },
  (set) => {
    const n = 12 + set;
    const half = n / 2;
    return {
      topic: "Logical",
      question: `Half of ${n} is:`,
      options: [String(half - 1), String(half), String(half + 1), String(half + 2)],
      answer: 1,
    };
  },
  (set) => {
    const n = 20 + set * 2;
    const quarter = n / 4;
    return {
      topic: "Logical",
      question: `Quarter of ${n} is:`,
      options: [String(quarter - 1), String(quarter), String(quarter + 1), String(quarter + 2)],
      answer: 1,
    };
  },
];

const diTemplates = [
  (set) => {
    const values = [40 + set, 50 + set, 60 + set, 70 + set];
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    return {
      topic: "DI",
      question: `Data values are ${values.join(", ")}. Mean is:`,
      options: [String(mean - 1), String(mean), String(mean + 1), String(mean + 2)],
      answer: 1,
    };
  },
  (set) => {
    const oldVal = 80 + set * 2;
    const newVal = oldVal + 20;
    const pct = Math.round(((newVal - oldVal) * 100) / oldVal);
    return {
      topic: "DI",
      question: `Value rises from ${oldVal} to ${newVal}. Percentage increase is:`,
      options: [`${pct - 2}%`, `${pct}%`, `${pct + 2}%`, `${pct + 4}%`],
      answer: 1,
    };
  },
  (set) => {
    const total = 250 + set * 10;
    const passPct = 60 + set;
    const passed = Math.round((total * passPct) / 100);
    return {
      topic: "DI",
      question: `Out of ${total} candidates, ${passPct}% passed. Number passed is:`,
      options: [String(passed - 3), String(passed), String(passed + 3), String(passed + 6)],
      answer: 1,
    };
  },
  (set) => {
    const total = 360;
    const pct = 20 + set;
    const deg = Math.round((total * pct) / 100);
    return {
      topic: "DI",
      question: `In a pie chart of 360 degrees, ${pct}% equals:`,
      options: [`${deg - 5} degrees`, `${deg} degrees`, `${deg + 5} degrees`, `${deg + 10} degrees`],
      answer: 1,
    };
  },
  (set) => {
    const arr = [10 + set, 12 + set, 14 + set, 16 + set, 18 + set];
    const median = arr[2];
    return {
      topic: "DI",
      question: `For data ${arr.join(", ")}, median is:`,
      options: [String(median - 1), String(median), String(median + 1), String(median + 2)],
      answer: 1,
    };
  },
  (set) => {
    const produced = 100 + set * 10;
    const defect = 5 + set;
    const pct = Math.round((defect * 100) / produced);
    return {
      topic: "DI",
      question: `A plant makes ${produced} units with ${defect} defects. Defect percentage is:`,
      options: [`${pct - 1}%`, `${pct}%`, `${pct + 1}%`, `${pct + 2}%`],
      answer: 1,
    };
  },
  (set) => {
    const y1 = 8 + set;
    const y2 = 10 + set;
    const y3 = 12 + set;
    const avg = Math.round((y1 + y2 + y3) / 3);
    return {
      topic: "DI",
      question: `Profit percentages are ${y1}, ${y2}, ${y3}. Average is:`,
      options: [String(avg - 1), String(avg), String(avg + 1), String(avg + 2)],
      answer: 1,
    };
  },
  (set) => {
    const a = 2 + set;
    const b = 3 + set;
    const c = 5 + set;
    const total = (a + b + c) * 20;
    const second = Math.round((b * total) / (a + b + c));
    return {
      topic: "DI",
      question: `Employees are in ratio ${a}:${b}:${c}, total ${total}. Second group has:`,
      options: [String(second - 5), String(second), String(second + 5), String(second + 10)],
      answer: 1,
    };
  },
  (set) => {
    const marks = [55 + set, 60 + set, 65 + set, 70 + set];
    const max = Math.max(...marks);
    return {
      topic: "DI",
      question: `Scores are ${marks.join(", ")}. Highest score is:`,
      options: [String(max - 2), String(max), String(max + 2), String(max + 4)],
      answer: 1,
    };
  },
  (set) => {
    const salary = [20 + set, 22 + set, 24 + set, 26 + set];
    const sum = salary.reduce((a, b) => a + b, 0);
    return {
      topic: "DI",
      question: `Monthly payouts (in lakhs) are ${salary.join(", ")}. Total payout is:`,
      options: [String(sum - 2), String(sum), String(sum + 2), String(sum + 4)],
      answer: 1,
    };
  },
];

const verbalTemplates = [
  (set) => {
    const a = namesA[set - 1];
    return {
      topic: "Verbal",
      question: `Choose the grammatically correct sentence:`,
      options: [
        `${a} have completed the task.`,
        `${a} has completed the task.`,
        `${a} were completed the task.`,
        `${a} completing the task.`,
      ],
      answer: 1,
    };
  },
  (set) => {
    const [word, meaning] = synonyms[set - 1];
    return {
      topic: "Verbal",
      question: `Best synonym of ${word}:`,
      options: ["random", meaning, "rigid", "unclear"],
      answer: 1,
    };
  },
  (set) => {
    const [word, opposite] = antonyms[set - 1];
    return {
      topic: "Verbal",
      question: `Choose the antonym of ${word}:`,
      options: ["similar", opposite, "related", "close"],
      answer: 1,
    };
  },
  (set) => {
    const a = namesA[set - 1];
    return {
      topic: "Verbal",
      question: `Fill in the blank: ${a} insisted ___ paying the bill.`,
      options: ["for", "on", "to", "at"],
      answer: 1,
    };
  },
  (set) => {
    const a = namesB[set - 1];
    return {
      topic: "Verbal",
      question: `Choose correct preposition: ${a} is good ___ mathematics.`,
      options: ["in", "at", "on", "for"],
      answer: 1,
    };
  },
  (set) => {
    const a = namesA[set - 1];
    return {
      topic: "Verbal",
      question: `Choose passive voice of: "${a} completed the report."`,
      options: [
        `The report is completed by ${a}.`,
        `The report was completed by ${a}.`,
        `The report has complete ${a}.`,
        `${a} was report completed.`,
      ],
      answer: 1,
    };
  },
  () => {
    return {
      topic: "Verbal",
      question: `Choose the correct spelling:`,
      options: ["Accomodate", "Accommodate", "Acommodate", "Accommadate"],
      answer: 1,
    };
  },
  () => {
    return {
      topic: "Verbal",
      question: `Choose the best professional response:`,
      options: [
        "This cannot be done.",
        "I may be wrong, but here is my approach.",
        "Not my task.",
        "I have no idea.",
      ],
      answer: 1,
    };
  },
  () => {
    return {
      topic: "Verbal",
      question: `Identify the correct sentence:`,
      options: [
        "Neither of the players are ready.",
        "Neither of the players is ready.",
        "Neither players is ready.",
        "Neither players are ready.",
      ],
      answer: 1,
    };
  },
  (set) => {
    const a = namesA[set - 1];
    const b = namesB[set - 1];
    return {
      topic: "Verbal",
      question: `Pick the sentence with correct subject-verb agreement:`,
      options: [
        `${a} and ${b} is attending the interview.`,
        `${a} and ${b} are attending the interview.`,
        `${a} and ${b} was attending the interview.`,
        `${a} and ${b} has attending the interview.`,
      ],
      answer: 1,
    };
  },
];

function gcd(a, b) {
  let x = a;
  let y = b;
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

function resolveDifficulty(index) {
  if (index < 20) return "Easy";
  if (index < 40) return "Medium";
  return "Hard";
}

function buildSet(set) {
  const setQuestions = [];
  const builders = [...quantTemplates, ...logicalTemplates, ...diTemplates, ...verbalTemplates];

  builders.forEach((builder, idx) => {
    const q = builder(set);
    setQuestions.push({
      id: `${set}-${idx + 1}`,
      topic: q.topic,
      difficulty: resolveDifficulty(idx),
      question: `${q.question} [Set ${set}]`,
      options: q.options,
      answer: q.answer,
    });
  });

  return setQuestions;
}

const aptitudeQuestions = Array.from({ length: TOTAL_SETS }, (_, i) => buildSet(i + 1)).flat();

export default aptitudeQuestions;
