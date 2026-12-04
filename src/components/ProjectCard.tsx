import { CalendarDays, Trash2, Pencil } from "lucide-react";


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
}: ProjectCardProps){
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition">

      <div className="flex justify-between items-start">
        <div className={`w-11 h-11 rounded-xl ${color}`} />

<div className="flex items-center gap-3">
  <button
    onClick={onEdit}
    title="Edit project"
    className="text-slate-400 hover:text-indigo-600 transition"
  >
    <Pencil size={19} />
  </button>

  <button
    onClick={onDelete}
    title="Delete project"
    className="text-slate-400 hover:text-red-600 transition"
  >
    <Trash2 size={19} />
  </button>
</div>
      </div>

      <h3 className="text-lg font-bold text-slate-800 mt-5">
        {title}
      </h3>

      <p className="text-sm text-slate-500 mt-2">
        {description}
      </p>

      <div className="flex justify-between items-center mt-6">
        <span className="text-sm text-slate-500">
          Progress
        </span>

        <span className="text-sm font-bold text-slate-800">
          {progress}%
        </span>
      </div>

      <div className="w-full bg-slate-100 h-2 rounded-full mt-2 overflow-hidden">
        <div
          className="h-full bg-indigo-600 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex justify-between items-center mt-5">

        <span className="text-xs text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
          {status}
        </span>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <CalendarDays size={15} />
          {deadline}
        </div>

      </div>

    </div>
  );
}

export default ProjectCard;
