export default function StatCard({ title, value, caption, Icon, accent }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{caption}</p>
        </div>
        <span className={`rounded-lg p-2.5 ${accent}`}>
          <Icon aria-hidden="true" size={20} />
        </span>
      </div>
    </article>
  );
}
