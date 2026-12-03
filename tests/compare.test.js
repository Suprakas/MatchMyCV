import { describe, expect, it } from 'vitest';
import { buildSegments, compareTexts, verdict } from '../src/lib/compare';

describe('compareTexts', () => {
  it('splits the job skills into matched and missing, and scores the match', () => {
    const resume = 'React, JavaScript, Jest, MongoDB';
    const job = 'Looking for React, TypeScript, Jest and Next.js skills';
    const result = compareTexts(resume, job);

    expect(result.matched).toEqual(['React', 'Jest']);
    expect(result.missing).toEqual(['TypeScript', 'Next.js']);
    expect(result.extra).toEqual(['JavaScript', 'MongoDB']);
    expect(result.score).toBe(50); // 2 of 4
  });

  it('has no score when the job mentions no known skills', () => {
    expect(compareTexts('React', 'Friendly team, great office').score).toBeNull();
    expect(verdict(null)).toMatch(/Paste a job description/);
    expect(verdict(85)).toBe('Strong match');
  });
});

describe('buildSegments', () => {
  it('marks each mention as matched or missing and keeps the rest as plain text', () => {
    expect(buildSegments('Need React and Vue.', ['React'])).toEqual([
      { text: 'Need ', status: null },
      { text: 'React', status: 'matched' },
      { text: ' and ', status: null },
      { text: 'Vue', status: 'missing' },
      { text: '.', status: null },
    ]);
  });
});
