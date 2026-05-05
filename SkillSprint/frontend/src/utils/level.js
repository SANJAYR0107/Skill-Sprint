// Calculates level based on XP
export function calculateLevel(xp) {
  if (!xp || xp < 0) return 1;
  return Math.floor(xp / 100) + 1;
}

// Calculates XP needed for next level
export function nextLevelXP(level) {
  return level * 100;
}
