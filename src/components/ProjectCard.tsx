
import {
  CalendarDays,
  Trash2,
  Pencil,
  FolderKanban,
  Clock,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  progress: number;
  deadline: string;
  color: string;
  status: string;
  onDelete: () => void;
  onEdit: () => void;
}

function ProjectCard({
  title,
  description,
  progress,
  deadline,
  color,
  status,
  onDelete,
  onEdit,
}: ProjectCardProps) {
  const safeProgress = Math.min(100, Math.max(0, progress));

  const deadlineDate = new Date(deadline);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isValidDate = !Number.isNaN(deadlineDate.getTime());
  deadlineDate.setHours(0, 0, 0, 0);

  const daysRemaining = isValidDate
    ? Math.ceil(
        (deadlineDate.getTime() - today.getTime()) /
          (1000 * 60 * 60 * 24)
      )
    : null;

  const deadlineLabel =
    daysRemaining === null
      ? "No deadline"
      : daysRemaining < 0
        ? "Overdue"
        : daysRemaining <= 3
          ? "Due Soon"
          : "Upcoming";

  const progressColor =
    safeProgress === 100
      ? "bg-emerald-500"
      : safeProgress >= 60
        ? "bg-indigo-600"
        : safeProgress >= 30
          ? "bg-amber-500"
          : "bg-rose-500";

  const statusStyles: Record<string, string> = {
    Completed: "bg-emerald-50 text-emerald-700",
    "In Progress": "bg-indigo-50 text-indigo-700",
    "On Hold": "bg-amber-50 text-amber-700",
    Planning: "bg-slate-100 text-slate-700",
  };

  const deadlineStyles =
    deadlineLabel === "Overdue"
      ? "text-red-600 bg-red-50"
      : deadlineLabel === "Due Soon"
        ? "text-amber-600 bg-amber-50"
        : "text-slate-500 bg-slate-50";

  const DeadlineIcon =
    deadlineLabel === "Overdue"
      ? AlertCircle
      : deadlineLabel === "Upcoming"
        ? CalendarDays
        : Clock;

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}
        >
          <FolderKanban size={22} className="text-white" />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onEdit}
            title="Edit project"
            aria-label={`Edit ${title}`}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
          >
            <Pencil size={17} />
          </button>

          <button
            onClick={onDelete}
            title="Delete project"
            aria-label={`Delete ${title}`}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>

      {/* Project Information */}
      <div className="mt-5">
        <h3 className="text-lg font-bold text-slate-800 transition group-hover:text-indigo-600">
          {title}
        </h3>

        <p className="mt-2 min-h-10 text-sm leading-6 text-slate-500">
          {description || "No project description available."}
        </p>
      </div>

      {/* Progress */}
      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500">
            Project Progress
          </span>

          <span className="text-sm font-bold text-slate-800">
            {safeProgress}%
          </span>
        </div>

        <div
          className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={safeProgress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${title} progress`}
        >
          <div
            className={`h-full rounded-full transition-all duration-500 ${progressColor}`}
            style={{ width: `${safeProgress}%` }}
          />
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {safeProgress === 100
              ? "Project completed"
              : `${100 - safeProgress}% remaining`}
          </span>

          {safeProgress === 100 && (
            <CheckCircle2 size={15} className="text-emerald-500" />
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
            statusStyles[status] || "bg-slate-100 text-slate-600"
          }`}
        >
          {status}
        </span>

        <div
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${deadlineStyles}`}
        >
          <DeadlineIcon size={14} />
          {deadlineLabel}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
        <CalendarDays size={14} />
        Deadline:{" "}
        {isValidDate
          ? deadlineDate.toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })
          : "Not set"}
      </div>
    </div>
  );
}

export default ProjectCard;
