import { describe, expect, it } from 'vitest';
import { extractSkills, findSkillMentions } from '../src/lib/skills';

describe('extractSkills', () => {
  it('treats aliases and different spellings as the same skill', () => {
    expect(extractSkills('Worked with JS, ReactJS and node')).toEqual(['JavaScript', 'React', 'Node.js']);
    expect(extractSkills('Redux Toolkit, tailwind, MUI')).toEqual(['Redux', 'Tailwind CSS', 'Material UI']);
  });

  it('only matches whole words', () => {
    expect(extractSkills('JavaScript developer')).toEqual(['JavaScript']); // no "Java"
    expect(extractSkills('C++ and C#')).toEqual(['C#', 'C++']);
    expect(extractSkills('Node.js backend')).toEqual(['Node.js']); // no separate "JS"
  });

  it('matches "REST" only in capitals', () => {
    expect(extractSkills('Built REST services')).toEqual(['REST APIs']);
    expect(extractSkills('The rest of the team')).toEqual([]);
  });

  it('prefers the longer mention when two overlap', () => {
    const mentions = findSkillMentions('React Router');
    expect(mentions).toEqual([{ start: 0, end: 12, skill: 'React Router' }]);
  });
});
