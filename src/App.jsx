import { useMemo, useState } from 'react';
import TextPanel from './components/TextPanel';
import ScoreCard from './components/ScoreCard';
import SkillGroup from './components/SkillGroup';
import HighlightedText from './components/HighlightedText';
import { useStoredState } from './hooks/useStoredState';
import { compareTexts } from './lib/compare';
import { SAMPLE_JOB, SAMPLE_RESUME } from './data/samples';

export default function App() {
  const [resume, setResume] = useStoredState('matchmycv.resume', '');
  const [job, setJob] = useStoredState('matchmycv.job', '');
  const [copied, setCopied] = useState(false);

  // Results are worked out from the two texts, never stored separately.
  const result = useMemo(() => compareTexts(resume, job), [resume, job]);
  const hasBoth = resume.trim() !== '' && job.trim() !== '';

  async function copyMissing() {
    try {
      await navigator.clipboard.writeText(result.missing.join(', '));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="min-h-screen font-sans text-slate-900">
      <header className="bg-blue-900 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-lime-300 text-xl font-extrabold text-blue-900" aria-hidden="true">
              M
            </span>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">MatchMyCV</h1>
              <p className="text-blue-200">How well does your resume match the job?</p>
            </div>
          </div>
          <p className="rounded-full bg-white/10 px-3 py-1 text-sm text-blue-100 ring-1 ring-white/20">
            🔒 Runs in your browser. Nothing is uploaded.
          </p>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6">
        <div className="grid gap-4 md:grid-cols-2">
          <TextPanel
            label="Your resume"
            hint="Paste your resume text here"
            value={resume}
            onChange={setResume}
            sample={SAMPLE_RESUME}
          />
          <TextPanel
            label="Job description"
            hint="Paste the job description here"
            value={job}
            onChange={setJob}
            sample={SAMPLE_JOB}
          />
        </div>

        {!hasBoth ? (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-slate-600">
            Paste both texts, or press <strong>Load sample</strong> on each, to see your match.
          </p>
        ) : (
          <>
            <ScoreCard score={result.score} matchedCount={result.matched.length} jobSkillCount={result.jobSkillCount} />

            <div className="grid gap-4 md:grid-cols-2">
              <SkillGroup
                title="Missing"
                description="The job asks for these, but your resume doesn't mention them."
                skills={result.missing}
                tone="missing"
                emptyText="Nothing missing. Your resume covers every skill the job mentions."
                action={
                  result.missing.length > 0 && (
                    <button
                      type="button"
                      onClick={copyMissing}
                      className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-rose-700 ring-1 ring-rose-200 hover:bg-rose-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                    >
                      {copied ? 'Copied ✓' : 'Copy list'}
                    </button>
                  )
                }
              />
              <SkillGroup
                title="Matched"
                description="Skills the job asks for that your resume already shows."
                skills={result.matched}
                tone="matched"
                emptyText="No matches yet."
              />
            </div>

            <HighlightedText text={job} matched={result.matched} />

            <SkillGroup
              title="Also on your resume"
              description="Your skills this job doesn't mention. Keep them, but lead with the matched ones."
              skills={result.extra}
              tone="extra"
              emptyText="None."
            />

            {result.missing.length > 0 && (
              <p className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200">
                <strong>Tip:</strong> only add a missing skill if you've really used it. If you have, mention it in a
                project bullet, not just the skills list, so the interviewer has something to ask about.
              </p>
            )}
          </>
        )}
      </main>

      <footer className="px-4 pb-10 pt-4 text-center text-sm text-slate-500">
        Built by <strong className="text-slate-700">Suprakash Ballav</strong> with React 19 and Tailwind CSS. Recognises{' '}
        about 70 tech skills and their common spellings.
      </footer>
    </div>
  );
}
