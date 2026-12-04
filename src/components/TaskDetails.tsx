interface Task {
  id: number;
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  status: "To Do" | "In Progress" | "Completed";
  dueDate: string;
  project: string;
}

interface TaskDetailsProps {
  task: Task;
  onBack: () => void;
  onEdit: () => void;
}

function TaskDetails({ task, onBack, onEdit }: TaskDetailsProps) {
  return (
    <div className="p-6">
      <button
        onClick={onBack}
        className="mb-6 text-sm font-medium text-indigo-600 hover:underline"
      >
        Back to Tasks
      </button>

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">{task.title}</h1>

          <button
            onClick={onEdit}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Edit Task
          </button>
        </div>

        <p className="mt-4 text-gray-600">{task.description}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Priority</p>
            <p className="mt-1 font-semibold">{task.priority}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Status</p>
            <p className="mt-1 font-semibold">{task.status}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Due Date</p>
            <p className="mt-1 font-semibold">{task.dueDate}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Project</p>
            <p className="mt-1 font-semibold">{task.project}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskDetails;