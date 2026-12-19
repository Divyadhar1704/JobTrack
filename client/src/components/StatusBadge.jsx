const styles = {
  Applied: "bg-blue-50 text-blue-700 ring-blue-600/10",
  Interview: "bg-violet-50 text-violet-700 ring-violet-600/10",
  Offer: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-600/10",
  Withdrawn: "bg-slate-100 text-slate-600 ring-slate-500/10",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
        styles[status] || styles.Applied
      }`}
    >
      {status}
    </span>
  );
}
