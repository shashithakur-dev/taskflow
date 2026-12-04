
import {
  useState,
  useEffect,
  type FormEvent,
  type ChangeEvent,
} from "react";
import { X, CalendarDays, Flag, FolderKanban } from "lucide-react";

interface TaskFormData {
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  status: "To Do" | "In Progress" | "Completed";
  dueDate: string;
  project: string;
}

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (task: TaskFormData) => void;
  initialTask?: (TaskFormData & { id: number }) | null;
}

function CreateTaskModal({
  isOpen,
  onClose,
  onCreate,
  initialTask,
}: CreateTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] =
    useState<TaskFormData["priority"]>("Medium");
  const [status, setStatus] =
    useState<TaskFormData["status"]>("To Do");
  const [dueDate, setDueDate] = useState("");
  const [project, setProject] = useState("TaskFlow");
  const [error, setError] = useState("");

  const isEditing = Boolean(initialTask);

  // Get Today's Date
  const today = new Date().toLocaleDateString("en-CA");

  // Populate or Reset Form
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

    setError("");
  }, [initialTask, isOpen]);

  // Close With Escape Key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Priority Styling
  const getPriorityStyle = (value: TaskFormData["priority"]) => {
    switch (value) {
      case "High":
        return priority === "High"
          ? "border-red-500 bg-red-50 text-red-700"
          : "border-gray-200 bg-white text-gray-600";

      case "Medium":
        return priority === "Medium"
          ? "border-yellow-500 bg-yellow-50 text-yellow-700"
          : "border-gray-200 bg-white text-gray-600";

      case "Low":
        return priority === "Low"
          ? "border-green-500 bg-green-50 text-green-700"
          : "border-gray-200 bg-white text-gray-600";
    }
  };

  // Handle Form Submission
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    if (title.trim().length < 3) {
      setError("Task title must contain at least 3 characters.");
      return;
    }

    if (!description.trim()) {
      setError("Please enter a task description.");
      return;
    }

    if (!dueDate) {
      setError("Please select a due date.");
      return;
    }

    if (dueDate < today) {
      setError("Due date cannot be in the past.");
      return;
    }

    if (!project.trim()) {
      setError("Please select a project.");
      return;
    }

    onCreate({
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      dueDate,
      project,
    });

    onClose();
  };

  const handleTitleChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    setTitle(event.target.value);

    if (error) setError("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {isEditing ? "Edit Task" : "Create New Task"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {isEditing
                ? "Update your task details."
                : "Add a new task to your workspace."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
            aria-label="Close modal"
          >
            <X size={21} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-5">
            {/* Task Title */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Task Title <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                placeholder="e.g. Build dashboard UI"
                value={title}
                onChange={handleTitleChange}
                maxLength={100}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />

              <div className="mt-1 text-right text-xs text-gray-400">
                {title.length}/100
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Description <span className="text-red-500">*</span>
              </label>

              <textarea
                placeholder="Describe what needs to be done..."
                value={description}
                onChange={(event) => {
                  setDescription(event.target.value);
                  if (error) setError("");
                }}
                rows={4}
                maxLength={500}
                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />

              <div className="mt-1 text-right text-xs text-gray-400">
                {description.length}/500
              </div>
            </div>

            {/* Priority Selection */}
            <div>
              <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Flag size={16} />
                Priority
              </label>

              <div className="grid grid-cols-3 gap-3">
                {(["Low", "Medium", "High"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPriority(item)}
                    className={`rounded-xl border-2 px-3 py-3 text-sm font-semibold transition ${getPriorityStyle(
                      item
                    )}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Status and Project */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Status
                </label>

                <select
                  value={status}
                  onChange={(event) =>
                    setStatus(
                      event.target.value as TaskFormData["status"]
                    )
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500"
                >
                  <option value="To Do">To Do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <FolderKanban size={16} />
                  Project
                </label>

                <select
                  value={project}
                  onChange={(event) => setProject(event.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500"
                >
                  <option value="TaskFlow">TaskFlow</option>
                  <option value="Backend Development">
                    Backend Development
                  </option>
                </select>
              </div>
            </div>

            {/* Due Date */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                <CalendarDays size={16} />
                Due Date <span className="text-red-500">*</span>
              </label>

              <input
                type="date"
                value={dueDate}
                min={today}
                onChange={(event) => {
                  setDueDate(event.target.value);
                  if (error) setError("");
                }}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Validation Error */}
            {error && (
              <div className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              {isEditing ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTaskModal;
