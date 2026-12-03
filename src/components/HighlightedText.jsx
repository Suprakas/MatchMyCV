import { useMemo } from 'react';
import { buildSegments } from '../lib/compare';

/** The job description with each skill mention coloured: green = you have it, red = missing. */
export default function HighlightedText({ text, matched }) {
  const segments = useMemo(() => buildSegments(text, matched), [text, matched]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" aria-labelledby="highlight-heading">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 id="highlight-heading" className="font-bold text-slate-900">
          The job description, skill by skill
        </h2>
        <p className="flex gap-3 text-xs font-medium">
          <span className="rounded bg-green-100 px-1.5 py-0.5 text-green-800">you have it</span>
          <span className="rounded bg-rose-100 px-1.5 py-0.5 text-rose-800">missing</span>
        </p>
      </div>
      <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
        {segments.map((segment, i) =>
          segment.status ? (
            <mark
              key={i}
              className={`rounded px-1 font-semibold ${
                segment.status === 'matched' ? 'bg-green-100 text-green-800' : 'bg-rose-100 text-rose-800'
              }`}
            >
              {segment.text}
              <span className="sr-only">{segment.status === 'matched' ? ' (in your resume)' : ' (missing)'}</span>
            </mark>
          ) : (
            <span key={i}>{segment.text}</span>
          ),
        )}
      </p>
    </section>
  );
}
