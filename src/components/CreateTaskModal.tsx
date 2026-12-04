
import { useState, useEffect, type FormEvent } from "react";
import { X } from "lucide-react";

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
onCreate: (task: {
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  status: "To Do" | "In Progress" | "Completed";
  dueDate: string;
  project: string;
}) => void;
  initialTask?: {
    id: number;
    title: string;
    description: string;
    priority: "Low" | "Medium" | "High";
    status: "To Do" | "In Progress" | "Completed";
    dueDate: string;
    project: string;
  } | null;
}

function CreateTaskModal({
  isOpen,
  onClose,
  onCreate,
  initialTask,
}: CreateTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Medium");
  const [status, setStatus] = useState<
    "To Do" | "In Progress" | "Completed"
  >("To Do");
  const [dueDate, setDueDate] = useState("");
  const [project, setProject] = useState("TaskFlow");

  useEffect(() => {
  if (initialTask) {
    setTitle(initialTask.title);
    setDescription(initialTask.description);
    setPriority(initialTask.priority);
    setStatus(initialTask.status);
    setDueDate(initialTask.dueDate);
    setProject(initialTask.project);
  } else {
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setStatus("To Do");
    setDueDate("");
    setProject("TaskFlow");
  }
}, [initialTask, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onCreate({
      title,
      description,
      priority,
      status,
      dueDate,
      project,
    });

    setTitle("");
    setDescription("");
    setPriority("Medium");
    setStatus("To Do");
    setDueDate("");
    setProject("TaskFlow");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold">Create New Task</h2>

          <button onClick={onClose} type="button">
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full rounded-xl border p-3"
            />

            <textarea
              placeholder="Task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border p-3"
              rows={3}
            />

            <div className="grid grid-cols-2 gap-4">
              <select
                value={priority}
                onChange={(e) =>
                  setPriority(e.target.value as typeof priority)
                }
                className="rounded-xl border p-3"
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>

              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as typeof status)
                }
                className="rounded-xl border p-3"
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
              className="w-full rounded-xl border p-3"
            />

            <select
              value={project}
              onChange={(e) => setProject(e.target.value)}
              className="w-full rounded-xl border p-3"
            >
              <option value="TaskFlow">TaskFlow</option>
              <option value="Backend Development">
                Backend Development
              </option>
            </select>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border px-5 py-3 text-sm font-medium"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTaskModal;
