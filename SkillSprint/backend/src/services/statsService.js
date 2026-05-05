const defaultSkills = [
  { name: "Python", total: 50 },
  { name: "Java", total: 50 },
  { name: "DSA", total: 40 },
  { name: "Web", total: 40 },
];

export const ensureSkills = (user) => {
  if (user.skills && user.skills.length > 0) {
    return user.skills.map((skill) => {
      const fallback = defaultSkills.find((item) => item.name === skill.name);
      return {
        name: skill.name,
        total: skill.total || fallback?.total || 40,
        solved: skill.solved || 0,
        attempted: skill.attempted || 0,
        accuracy: skill.accuracy || 0,
        level: skill.level || "Beginner",
      };
    });
  }
  return defaultSkills.map((skill) => ({
    name: skill.name,
    total: skill.total,
    solved: 0,
    attempted: 0,
    accuracy: 0,
    level: "Beginner",
  }));
};

export const computeAccuracy = (solved, attempted) => {
  if (!attempted) return 0;
  return Math.round((solved / attempted) * 100);
};

export const computeLevel = (accuracy, solved) => {
  if (solved >= 40 || accuracy >= 85) return "Advanced";
  if (solved >= 20 || accuracy >= 70) return "Intermediate";
  return "Beginner";
};

export const getProblemXp = (difficulty = "Easy") => {
  if (difficulty === "Hard") return 30;
  if (difficulty === "Medium") return 20;
  return 10;
};

export const toUtcDateString = (value) => {
  const date = value ? new Date(value) : new Date();
  return date.toISOString().slice(0, 10);
};

export const getUtcWeekStart = (value = new Date()) => {
  const date = new Date(value);
  const day = date.getUTCDay();
  const diff = (day + 6) % 7; // Monday=0
  date.setUTCDate(date.getUTCDate() - diff);
  date.setUTCHours(0, 0, 0, 0);
  return date;
};

const toWeekStartMillis = (value) => {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return getUtcWeekStart(date).getTime();
};

const normalizeWeeklyArray = (value) =>
  Array.isArray(value) && value.length === 7 ? value.map((item) => Number(item) || 0) : [0, 0, 0, 0, 0, 0, 0];

const upsertWeeklyHistory = (user, weekStart, xp) => {
  if (!user || !weekStart) return;
  const weekMillis = toWeekStartMillis(weekStart);
  if (!weekMillis) return;
  const history = Array.isArray(user.weeklyXpHistory) ? [...user.weeklyXpHistory] : [];
  const existingIndex = history.findIndex(
    (item) => toWeekStartMillis(item?.weekStart) === weekMillis
  );
  const normalized = normalizeWeeklyArray(xp);

  if (existingIndex >= 0) {
    const existing = normalizeWeeklyArray(history[existingIndex]?.xp);
    const merged = existing.map((value, index) =>
      Math.max(value, Number(normalized[index]) || 0)
    );
    history[existingIndex] = {
      weekStart: new Date(weekMillis),
      xp: merged,
    };
  } else {
    history.push({
      weekStart: new Date(weekMillis),
      xp: normalized,
    });
  }

  history.sort(
    (a, b) => (toWeekStartMillis(a?.weekStart) || 0) - (toWeekStartMillis(b?.weekStart) || 0)
  );
  user.weeklyXpHistory = history.slice(-16);
};

export const getWeeklyXpByWeekOffset = (user, offset = 0, now = new Date()) => {
  const currentWeekStart = getUtcWeekStart(now);
  currentWeekStart.setUTCDate(currentWeekStart.getUTCDate() + offset * 7);
  const targetMillis = currentWeekStart.getTime();

  const currentWeekMillis = toWeekStartMillis(user?.weeklyXpWeekStart);
  if (currentWeekMillis === targetMillis) {
    return normalizeWeeklyArray(user?.weeklyXp);
  }

  const history = Array.isArray(user?.weeklyXpHistory) ? user.weeklyXpHistory : [];
  const item = history.find((entry) => toWeekStartMillis(entry?.weekStart) === targetMillis);
  return normalizeWeeklyArray(item?.xp);
};

export const ensureWeeklyXpWindow = (user, now = new Date()) => {
  if (!user) return false;
  const currentWeekStart = getUtcWeekStart(now);
  const currentWeekMillis = currentWeekStart.getTime();
  const knownWeekMillis =
    toWeekStartMillis(user.weeklyXpWeekStart) ||
    toWeekStartMillis(user.weeklyGoal?.weekStart);

  const needsReset = knownWeekMillis !== currentWeekMillis;
  let didSanitize = false;
  if (needsReset) {
    if (knownWeekMillis) {
      upsertWeeklyHistory(user, new Date(knownWeekMillis), normalizeWeeklyArray(user.weeklyXp));
    }
    user.weeklyXp = [0, 0, 0, 0, 0, 0, 0];
  } else {
    const weekly = normalizeWeeklyArray(user.weeklyXp);
    const todayUtc = now.getUTCDay(); // 0=Sun, 1=Mon, ... 6=Sat
    const hasOccurred = (dayIndex) => {
      if (todayUtc === 0) return true; // Sunday closes the week.
      return dayIndex >= 1 && dayIndex <= todayUtc;
    };
    let sanitized = false;
    const carryOver = [0, 0, 0, 0, 0, 0, 0];
    for (let day = 0; day < 7; day += 1) {
      if (!hasOccurred(day) && Number(weekly[day] || 0) !== 0) {
        carryOver[day] = Number(weekly[day]) || 0;
        weekly[day] = 0;
        sanitized = true;
      }
    }
    if (sanitized) {
      user.weeklyXp = weekly;
      const hasCarryOver = carryOver.some((value) => value > 0);
      if (hasCarryOver) {
        const prevWeekStart = new Date(currentWeekStart);
        prevWeekStart.setUTCDate(prevWeekStart.getUTCDate() - 7);
        upsertWeeklyHistory(user, prevWeekStart, carryOver);
      }
      didSanitize = true;
    }
  }
  user.weeklyXpWeekStart = currentWeekStart;
  return needsReset || didSanitize;
};

export const updateLoginStreak = (user) => {
  const now = new Date();
  const last = user.lastLoginAt ? new Date(user.lastLoginAt) : null;
  if (!last) {
    user.loginStreak = 1;
    user.lastLoginAt = now;
    return true;
  }
  const lastDate = toUtcDateString(last);
  const todayDate = toUtcDateString(now);
  if (lastDate === todayDate) {
    // Heal legacy users where lastLoginAt exists but loginStreak was never initialized.
    if (!user.loginStreak || user.loginStreak < 1) {
      user.loginStreak = 1;
      return true;
    }
    return false;
  }
  const yesterday = new Date(now);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  const yesterdayDate = toUtcDateString(yesterday);
  user.loginStreak = lastDate === yesterdayDate ? (user.loginStreak || 0) + 1 : 1;
  user.lastLoginAt = now;
  return true;
};

export const updateDailyChallengeStreak = (user, slug, now = new Date()) => {
  if (!slug) return { updated: false, streak: user.dailyChallengeStreak || 0 };
  const last = user.lastDailyChallengeAt ? new Date(user.lastDailyChallengeAt) : null;
  const todayDate = toUtcDateString(now);
  if (last) {
    const lastDate = toUtcDateString(last);
    if (lastDate === todayDate) {
      return { updated: false, streak: user.dailyChallengeStreak || 0 };
    }
    const yesterday = new Date(now);
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);
    const yesterdayDate = toUtcDateString(yesterday);
    user.dailyChallengeStreak =
      lastDate === yesterdayDate ? (user.dailyChallengeStreak || 0) + 1 : 1;
  } else {
    user.dailyChallengeStreak = 1;
  }

  user.lastDailyChallengeAt = now;
  const history = Array.isArray(user.dailyChallengeHistory)
    ? user.dailyChallengeHistory
    : [];
  history.push({ date: todayDate, slug });
  user.dailyChallengeHistory = history.slice(-90);
  return { updated: true, streak: user.dailyChallengeStreak || 0 };
};

const applyXpAndStreak = (user, xpGain, solvedIncrement = 0) => {
  if (!xpGain && !solvedIncrement) return;

  user.xp = (user.xp || 0) + (xpGain || 0);

  const now = new Date();
  ensureWeeklyXpWindow(user, now);
  const dayIndex = now.getUTCDay();

  const weekly = user.weeklyXp?.length === 7 ? user.weeklyXp : [0, 0, 0, 0, 0, 0, 0];
  weekly[dayIndex] = (weekly[dayIndex] || 0) + (xpGain || 0);
  user.weeklyXp = weekly;

  if (solvedIncrement > 0) {
    const daily = user.dailySolved?.length === 7 ? user.dailySolved : [0, 0, 0, 0, 0, 0, 0];
    daily[dayIndex] = (daily[dayIndex] || 0) + solvedIncrement;
    user.dailySolved = daily;
  }

  const last = user.lastSolvedAt ? new Date(user.lastSolvedAt) : null;
  if (last) {
    const lastDate = toUtcDateString(last);
    const todayDate = toUtcDateString(now);
    if (lastDate !== todayDate) {
      const yesterday = new Date(now);
      yesterday.setUTCDate(yesterday.getUTCDate() - 1);
      const yesterdayDate = toUtcDateString(yesterday);
      if (lastDate === yesterdayDate) {
        user.streak = (user.streak || 0) + 1;
      } else {
        user.streak = 1;
      }
    }
  } else {
    user.streak = 1;
  }
  user.lastSolvedAt = now;
};

export const updateSkillStats = (user, skillName, solvedIncrement = 0) => {
  if (!skillName || solvedIncrement <= 0) return;

  const skills = ensureSkills(user);
  const skillEntry = skills.find((entry) => entry.name === skillName) || skills[0];
  skillEntry.attempted = (skillEntry.attempted || 0) + solvedIncrement;
  skillEntry.solved = (skillEntry.solved || 0) + solvedIncrement;
  skillEntry.accuracy = computeAccuracy(skillEntry.solved, skillEntry.attempted);
  skillEntry.level = computeLevel(skillEntry.accuracy, skillEntry.solved);

  user.skills = skills.map((entry) => ({
    name: entry.name,
    solved: entry.solved || 0,
    attempted: entry.attempted || 0,
    total: entry.total || 50,
    accuracy: entry.accuracy || 0,
    level: entry.level || "Beginner",
  }));
};

export const applySolvedProblem = (user, { passed, skill = "DSA", difficulty = "Easy", slug }) => {
  if (!passed) return;

  const solvedSet = new Set(user.solvedProblems || []);
  const isNewSolve = slug ? !solvedSet.has(slug) : true;

  if (isNewSolve) {
    user.problemsSolved = (user.problemsSolved || 0) + 1;
    const xpGain = getProblemXp(difficulty);
    applyXpAndStreak(user, xpGain, 1);
    updateSkillStats(user, skill, 1);
  }

  if (slug) {
    solvedSet.add(slug);
    user.solvedProblems = Array.from(solvedSet);
  }

  if (slug && user.planner?.days?.length) {
    user.planner.days.forEach((day) => {
      day.problems?.forEach((problem) => {
        if (problem.slug === slug) {
          problem.completed = true;
        }
      });
    });
  }
};
