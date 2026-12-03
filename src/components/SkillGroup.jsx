const TONES = {
  matched: { box: 'border-green-200 bg-green-50', title: 'text-green-800', chip: 'bg-green-600 text-white', mark: '✓' },
  missing: { box: 'border-rose-200 bg-rose-50', title: 'text-rose-800', chip: 'bg-rose-600 text-white', mark: '✕' },
  extra: { box: 'border-slate-200 bg-white', title: 'text-slate-700', chip: 'bg-slate-200 text-slate-800', mark: '+' },
};

/** A titled group of skill chips: matched, missing or extra. */
export default function SkillGroup({ title, description, skills, tone, emptyText, action }) {
  const t = TONES[tone];
  return (
    <section className={`flex flex-col gap-3 rounded-2xl border p-4 ${t.box}`} aria-label={title}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className={`font-bold ${t.title}`}>
            {title} <span className="tabular-nums">({skills.length})</span>
          </h2>
          <p className="text-sm text-slate-600">{description}</p>
        </div>
        {action}
      </div>
      {skills.length === 0 ? (
        <p className="text-sm text-slate-500">{emptyText}</p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li key={skill} className={`rounded-full px-3 py-1 text-sm font-semibold ${t.chip}`}>
              <span aria-hidden="true">{t.mark} </span>
              {skill}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
