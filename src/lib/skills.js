import { SKILLS } from '../data/skills';

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// A term only counts as a whole word: "Java" must not match inside "JavaScript",
// and "C" must not match inside "C++". Before it: no letter, digit, +, # or dot.
// After it: no letter, digit, + or #.
const wrap = (alternatives) => `(?<![A-Za-z0-9+#.])(?:${alternatives})(?![A-Za-z0-9+#])`;

function buildMatcher(caseSensitive) {
  const termToSkill = new Map();
  for (const skill of SKILLS) {
    const terms = caseSensitive ? skill.exactCase ?? [] : [skill.name, ...skill.aliases];
    for (const term of terms) termToSkill.set(caseSensitive ? term : term.toLowerCase(), skill.name);
  }
  if (termToSkill.size === 0) return null;
  // Longest terms first, so "React Router" wins over "React".
  const pattern = [...termToSkill.keys()].sort((a, b) => b.length - a.length).map(escapeRegex).join('|');
  return { regex: new RegExp(wrap(pattern), caseSensitive ? 'g' : 'gi'), termToSkill, caseSensitive };
}

const MATCHERS = [buildMatcher(false), buildMatcher(true)].filter(Boolean);

/**
 * Every place a known skill is mentioned in `text`:
 * [{ start, end, skill }], sorted and never overlapping (the longer mention wins).
 */
export function findSkillMentions(text) {
  const found = [];
  for (const { regex, termToSkill, caseSensitive } of MATCHERS) {
    for (const match of text.matchAll(regex)) {
      const key = caseSensitive ? match[0] : match[0].toLowerCase();
      found.push({ start: match.index, end: match.index + match[0].length, skill: termToSkill.get(key) });
    }
  }

  found.sort((a, b) => a.start - b.start || b.end - a.end);
  const mentions = [];
  for (const mention of found) {
    const last = mentions[mentions.length - 1];
    if (!last || mention.start >= last.end) mentions.push(mention);
  }
  return mentions;
}

/** The distinct skills mentioned in `text`, in dictionary order. */
export function extractSkills(text) {
  const names = new Set(findSkillMentions(text).map((m) => m.skill));
  return SKILLS.map((s) => s.name).filter((name) => names.has(name));
}
