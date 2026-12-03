import { useId } from 'react';

/** A labelled textarea with "Load sample" and "Clear" buttons and a word count. */
export default function TextPanel({ label, hint, value, onChange, sample }) {
  const id = useId();
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="font-semibold text-slate-900">
          {label}
        </label>
        <div className="flex gap-2 text-sm">
          <button
            type="button"
            onClick={() => onChange(sample)}
            className="rounded-lg px-2.5 py-1 font-medium text-blue-700 hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Load sample
          </button>
          <button
            type="button"
            onClick={() => onChange('')}
            disabled={!value}
            className="rounded-lg px-2.5 py-1 font-medium text-slate-600 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40"
          >
            Clear
          </button>
        </div>
      </div>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={hint}
        rows={10}
        className="w-full resize-y rounded-xl border border-slate-300 p-3 text-sm leading-relaxed text-slate-800 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/25"
      />
      <p className="text-xs text-slate-500">{words} words</p>
    </div>
  );
}
