
import TaskDetails from "../components/TaskDetails";
import { Plus, Trash2, Pencil } from "lucide-react";
import { useState, useEffect } from "react";
import CreateTaskModal from "../components/CreateTaskModal";

interface Comment {
  id: number;
  text: string;
  author: string;
  createdAt: string;
}

interface Task {
  id: number;
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  status: "To Do" | "In Progress" | "Completed";
  dueDate: string;
  project: string;
  comments: Comment[];
}

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Design Dashboard UI",
    description: "Create the main dashboard layout.",
    priority: "High",
    status: "In Progress",
    dueDate: "2026-12-10",
    project: "TaskFlow",
    comments: [],
  },
  {
    id: 2,
    title: "Build Authentication API",
    description: "Develop login and registration APIs.",
    priority: "Medium",
    status: "To Do",
    dueDate: "2026-12-15",
    project: "Backend Development",
    comments: [],
  },
  {
    id: 3,
    title: "Test Responsive Layout",
    description: "Check the application on mobile devices.",
    priority: "Low",
    status: "Completed",
    dueDate: "2026-12-05",
    project: "TaskFlow",
    comments: [],
  },
];

function Tasks() {
  // Tasks State
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const savedTasks = localStorage.getItem("taskflow_tasks");

      if (savedTasks) {
        const parsedTasks: Task[] = JSON.parse(savedTasks);

        return parsedTasks.map((task) => ({
          ...task,
          comments: task.comments ?? [],
        }));
      }

      return initialTasks;
    } catch {
      return initialTasks;
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const [filter, setFilter] = useState<
    "All" | "Pending" | "Completed"
  >("All");

  const [search, setSearch] = useState("");

  // Task Statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status !== "Completed"
  ).length;

  // Create or Update Task
  const handleCreateTask = (
    taskData: Omit<Task, "id" | "comments">
  ) => {
    if (editingTask) {
      const updatedTask: Task = {
        ...editingTask,
        ...taskData,
      };

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === editingTask.id ? updatedTask : task
        )
      );

      setSelectedTask(updatedTask);
      setEditingTask(null);
    } else {
      const newTask: Task = {
        id: Date.now(),
        ...taskData,
        comments: [],
      };

      setTasks((previousTasks) => [
        newTask,
        ...previousTasks,
      ]);
    }

    setIsModalOpen(false);
  };

  // Delete Task
  const handleDeleteTask = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );

    if (selectedTask?.id === id) {
      setSelectedTask(null);
    }
  };

  // Update Task Status
  const handleUpdateStatus = (
    id: number,
    newStatus: Task["status"]
  ) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    );

    setSelectedTask((previousTask) =>
      previousTask?.id === id
        ? { ...previousTask, status: newStatus }
        : previousTask
    );
  };

  // Edit Task
  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  // Priority Colors
  const getPriorityStyle = (priority: Task["priority"]) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700";

      case "Medium":
        return "bg-yellow-100 text-yellow-700";

      case "Low":
        return "bg-green-100 text-green-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Due Date Status
  const getDueDateStatus = (dueDate: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const due = new Date(`${dueDate}T00:00:00`);

    if (due < today) {
      return "Overdue";
    }

    const difference =
      (due.getTime() - today.getTime()) /
      (1000 * 60 * 60 * 24);

    if (difference <= 2) {
      return "Due Soon";
    }

    return "Upcoming";
  };

  // Filter and Search Tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" && task.status !== "Completed") ||
      (filter === "Completed" && task.status === "Completed");

    const searchTerm = search.toLowerCase().trim();

    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm) ||
      task.description.toLowerCase().includes(searchTerm) ||
      task.project.toLowerCase().includes(searchTerm);

    return matchesFilter && matchesSearch;
  });

  // Save Tasks to localStorage
  useEffect(() => {
    localStorage.setItem("taskflow_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Close Modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  // Task Details Page
  if (selectedTask) {
    return (
      <TaskDetails
        task={selectedTask}
        onBack={() => setSelectedTask(null)}
        onEdit={() => {
          setEditingTask(selectedTask);
          setIsModalOpen(true);
          setSelectedTask(null);
        }}
      />
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Tasks</h1>
          <p className="mt-2 text-gray-500">
            Manage and track all your tasks.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingTask(null);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Plus size={18} />
          Create Task
        </button>
      </div>

      {/* Task Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">Total Tasks</p>
          <h2 className="mt-2 text-2xl font-bold">{totalTasks}</h2>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">Completed</p>
          <h2 className="mt-2 text-2xl font-bold">{completedTasks}</h2>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">Pending</p>
          <h2 className="mt-2 text-2xl font-bold">{pendingTasks}</h2>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-3">
          {(["All", "Pending", "Completed"] as const).map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                filter === item
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none focus:border-indigo-500 sm:w-64"
        />
      </div>

      {/* Task Cards */}
      <div className="grid gap-4">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => {
            const dueDateStatus = getDueDateStatus(task.dueDate);

            return (
              <div
                key={task.id}
                onClick={() => setSelectedTask(task)}
                className="cursor-pointer rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">
                    {task.title}
                  </h2>

                  <span
                    className={`rounded-full px-3 py-1 text-sm ${getPriorityStyle(
                      task.priority
                    )}`}
                  >
                    {task.priority}
                  </span>
                </div>

                <p className="mt-2 text-sm text-gray-500">
                  {task.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <div
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>Status:</span>

                      <select
                        value={task.status}
                        onChange={(e) =>
                          handleUpdateStatus(
                            task.id,
                            e.target.value as Task["status"]
                          )
                        }
                        className="rounded-lg border border-gray-200 px-2 py-1 text-sm"
                      >
                        <option value="To Do">To Do</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>

                    <span>Due: {task.dueDate}</span>

                    {task.status !== "Completed" && (
                      <span
                        className={`text-xs font-medium ${
                          dueDateStatus === "Overdue"
                            ? "text-red-600"
                            : dueDateStatus === "Due Soon"
                            ? "text-orange-600"
                            : "text-gray-500"
                        }`}
                      >
                        {dueDateStatus}
                      </span>
                    )}

                    <span>Project: {task.project}</span>
                  </div>

                  <div
                    className="flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => handleEditTask(task)}
                      className="rounded-lg p-2 text-indigo-600 hover:bg-indigo-50"
                      title="Edit Task"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      title="Delete Task"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
            <p className="font-semibold text-gray-700">
              No tasks found
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Try changing your search or filter.
            </p>
          </div>
        )}
      </div>

      {/* Create / Edit Task Modal */}
      <CreateTaskModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onCreate={handleCreateTask}
        initialTask={editingTask}
      />
    </div>
  );
}

export default Tasks;
