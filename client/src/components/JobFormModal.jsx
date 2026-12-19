import { useEffect, useState } from "react";
import { X } from "lucide-react";

const statuses = ["Applied", "Interview", "Offer", "Rejected", "Withdrawn"];
const jobTypes = ["Full-time", "Part-time", "Contract", "Internship", "Temporary", "Other"];

function dateValue(value) {
  return value ? new Date(value).toISOString().slice(0, 10) : "";
}

function todayValue() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

function initialValues(job) {
  return {
    company: job?.company || "",
    role: job?.role || "",
    location: job?.location || "",
    jobType: job?.jobType || "Full-time",
    salary: job?.salary || "",
    appliedDate: dateValue(job?.appliedDate) || todayValue(),
    status: job?.status || "Applied",
    website: job?.website || "",
    description: job?.description || "",
    notes: job?.notes || "",
    interviewDate: dateValue(job?.interviewDate),
  };
}

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

function Field({ label, className = "", children }) {
  return (
    <label className={`block text-sm font-medium text-slate-700 ${className}`}>
      {label}
      {children}
    </label>
  );
}

export default function JobFormModal({ error, job, saving, onClose, onSave, onClearError }) {
  const [values, setValues] = useState(() => initialValues(job));
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setValues(initialValues(job));
    setFormError("");
  }, [job]);

  function update(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setFormError("");
    onClearError();
  }

  function submit(event) {
    event.preventDefault();
    const company = values.company.trim();
    const role = values.role.trim();
    if (!company || !role) {
      setFormError("Company and role are required.");
      return;
    }

    if (values.website) {
      try {
        const url = new URL(values.website);
        if (!["http:", "https:"].includes(url.protocol)) {
          setFormError("Job posting URL must use http or https.");
          return;
        }
      } catch {
        setFormError("Enter a valid job posting URL.");
        return;
      }
    }

    onSave({ ...values, company, role });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) onClose();
      }}
    >
      <section
        aria-labelledby="job-form-title"
        aria-modal="true"
        className="max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
        role="dialog"
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900" id="job-form-title">
              {job ? "Edit application" : "Add application"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Keep the details of this opportunity in one place.
            </p>
          </div>
          <button
            aria-label="Close dialog"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            disabled={saving}
            onClick={onClose}
            type="button"
          >
            <X size={20} />
          </button>
        </div>

        <form className="space-y-5 px-6 py-5" onSubmit={submit}>
          {(formError || error) && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800" role="alert">
              {formError || error}
            </p>
          )}
          <fieldset className="grid gap-4 sm:grid-cols-2" disabled={saving}>
            <Field label="Company *" name="company">
              <input autoFocus className={inputClass} maxLength="150" name="company" onChange={update} required value={values.company} />
            </Field>
            <Field label="Role *" name="role">
              <input className={inputClass} maxLength="150" name="role" onChange={update} required value={values.role} />
            </Field>
            <Field label="Location" name="location">
              <input className={inputClass} maxLength="150" name="location" onChange={update} value={values.location} />
            </Field>
            <Field label="Job type" name="jobType">
              <select className={inputClass} name="jobType" onChange={update} value={values.jobType}>
                {jobTypes.map((type) => <option key={type}>{type}</option>)}
              </select>
            </Field>
            <Field label="Salary / stipend" name="salary">
              <input className={inputClass} maxLength="100" name="salary" onChange={update} placeholder="e.g. $80k–$95k" value={values.salary} />
            </Field>
            <Field label="Application date *" name="appliedDate">
              <input className={inputClass} name="appliedDate" onChange={update} required type="date" value={values.appliedDate} />
            </Field>
            <Field label="Status" name="status">
              <select className={inputClass} name="status" onChange={update} value={values.status}>
                {statuses.map((status) => <option key={status}>{status}</option>)}
              </select>
            </Field>
            <Field label="Interview date" name="interviewDate">
              <input className={inputClass} name="interviewDate" onChange={update} type="date" value={values.interviewDate} />
            </Field>
            <Field className="sm:col-span-2" label="Job posting URL" name="website">
              <input className={inputClass} maxLength="2048" name="website" onChange={update} placeholder="https://" type="url" value={values.website} />
            </Field>
            <Field className="sm:col-span-2" label="Description" name="description">
              <textarea className={inputClass} maxLength="5000" name="description" onChange={update} rows="3" value={values.description} />
            </Field>
            <Field className="sm:col-span-2" label="Notes" name="notes">
              <textarea className={inputClass} maxLength="5000" name="notes" onChange={update} rows="3" value={values.notes} />
            </Field>
          </fieldset>
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              disabled={saving}
              onClick={onClose}
              type="button"
            >
              Cancel
            </button>
            <button
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-60"
              disabled={saving}
              type="submit"
            >
              {saving ? "Saving…" : job ? "Save changes" : "Add application"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
