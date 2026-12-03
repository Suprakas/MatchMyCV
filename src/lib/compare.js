import { extractSkills, findSkillMentions } from './skills';

/**
 * Compares a resume with a job description.
 * score = % of the job's skills that also appear in the resume.
 */
export function compareTexts(resumeText, jobText) {
  const resumeSkills = extractSkills(resumeText);
  const jobSkills = extractSkills(jobText);
  const inResume = new Set(resumeSkills);
  const inJob = new Set(jobSkills);

  const matched = jobSkills.filter((skill) => inResume.has(skill));
  const missing = jobSkills.filter((skill) => !inResume.has(skill));
  const extra = resumeSkills.filter((skill) => !inJob.has(skill));
  const score = jobSkills.length ? Math.round((matched.length / jobSkills.length) * 100) : null;

  return { score, matched, missing, extra, jobSkillCount: jobSkills.length };
}

/** A short verdict for a score. */
export function verdict(score) {
  if (score === null) return 'Paste a job description to see your score';
  if (score >= 80) return 'Strong match';
  if (score >= 60) return 'Good match, a few gaps';
  if (score >= 40) return 'Partial match';
  return 'Weak match';
}

/**
 * Splits `text` into pieces so skill mentions can be highlighted:
 * [{ text, status }] where status is 'matched', 'missing' or null (plain text).
 */
export function buildSegments(text, matchedSkills) {
  const matched = new Set(matchedSkills);
  const segments = [];
  let position = 0;

  for (const { start, end, skill } of findSkillMentions(text)) {
    if (start > position) segments.push({ text: text.slice(position, start), status: null });
    segments.push({ text: text.slice(start, end), status: matched.has(skill) ? 'matched' : 'missing' });
    position = end;
  }
  if (position < text.length) segments.push({ text: text.slice(position), status: null });

  return segments;
}
