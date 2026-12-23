export default function SummaryCard({ status, title, summary, error }) {
  if (status === "idle") return null;

  return (
    <section className="panel mt-6" aria-live="polite">
      <h2 className="text-2xl font-bold">{title}</h2>
      {status === "loading" &&
        [100, 92, 70].map((w) => (
          <div key={w} className="shimmer" style={{ width: `${w}%` }} />
        ))}
      {status === "error" && <p className="mt-3 text-ribbon">{error}</p>}
      {status === "done" && (
        <div className="stagger">
          <p className="mt-4 text-lg leading-relaxed">{summary.overview}</p>
          <h3 className="mt-6 font-bold">Key themes</h3>
          <ul className="mt-2 list-disc pl-5">
            {summary.themes?.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="mt-6">
            <strong>Key verse:</strong> {summary.keyVerse}
          </p>
          <p className="mt-6 text-sm opacity-60">
            AI-generated summary. Read the chapter itself to check it.
          </p>
        </div>
      )}
    </section>
  );
}
