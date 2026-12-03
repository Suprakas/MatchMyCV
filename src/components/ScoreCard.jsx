import { verdict } from '../lib/compare';

/** The headline score: a ring showing the % of the job's skills found in the resume. */
export default function ScoreCard({ score, matchedCount, jobSkillCount }) {
  const value = score ?? 0;
  const tone = score === null ? '#cbd5e1' : value >= 80 ? '#16a34a' : value >= 60 ? '#65a30d' : value >= 40 ? '#d97706' : '#dc2626';

  return (
    <div className="flex items-center gap-5 rounded-2xl bg-blue-900 p-5 text-white shadow-md" aria-live="polite">
      <div
        className="grid size-24 shrink-0 place-items-center rounded-full"
        style={{ background: `conic-gradient(${tone} ${value * 3.6}deg, rgb(255 255 255 / 0.15) 0deg)` }}
        aria-hidden="true"
      >
        <div className="grid size-19 place-items-center rounded-full bg-blue-900 text-2xl font-extrabold tabular-nums">
          {score === null ? '–' : `${score}%`}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium uppercase tracking-wider text-blue-200">Match score</p>
        <p className="mt-1 text-xl font-bold">{verdict(score)}</p>
        {score !== null && (
          <p className="mt-1 text-sm text-blue-100">
            You have {matchedCount} of the {jobSkillCount} skills this job mentions.
          </p>
        )}
        <span className="sr-only">{score === null ? '' : `Score ${score} percent.`}</span>
      </div>
    </div>
  );
}
