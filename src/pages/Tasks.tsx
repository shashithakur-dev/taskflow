
import TaskDetails from "../components/TaskDetails";
import {
  Plus,
  Trash2,
  Pencil,
  Search,
  CalendarDays,
  CheckCircle2,
  Clock3,
  AlertCircle,
  ArrowUpDown,
  ListFilter,
} from "lucide-react";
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

type PriorityFilter = "All" | "High" | "Medium" | "Low";
type DueFilter = "All" | "Overdue" | "Due Soon" | "Upcoming";
type SortOption = "Newest" | "Oldest" | "Due Date";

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

  const [priorityFilter, setPriorityFilter] =
    useState<PriorityFilter>("All");

  const [dueFilter, setDueFilter] = useState<DueFilter>("All");

  const [sortBy, setSortBy] = useState<SortOption>("Newest");

  const [search, setSearch] = useState("");

  // Task Statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status !== "Completed"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const overdueTasks = tasks.filter(
    (task) =>
      task.status !== "Completed" &&
      getDueDateStatus(task.dueDate) === "Overdue"
  ).length;

  const completionPercentage =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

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

  // Add Comment
  const handleAddComment = (commentText: string) => {
    if (!selectedTask || !commentText.trim()) return;

    const newComment: Comment = {
      id: Date.now(),
      text: commentText.trim(),
      author: "You",
      createdAt: new Date().toISOString(),
    };

    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === selectedTask.id
          ? {
              ...task,
              comments: [...task.comments, newComment],
            }
          : task
      )
    );

    setSelectedTask((previousTask) =>
      previousTask
        ? {
            ...previousTask,
            comments: [...previousTask.comments, newComment],
          }
        : null
    );
  };

  // Delete Comment
  const handleDeleteComment = (commentId: number) => {
    if (!selectedTask) return;

    const updatedComments = selectedTask.comments.filter(
      (comment) => comment.id !== commentId
    );

    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === selectedTask.id
          ? { ...task, comments: updatedComments }
          : task
      )
    );

    setSelectedTask((previousTask) =>
      previousTask
        ? {
            ...previousTask,
            comments: updatedComments,
          }
        : null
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
  function getDueDateStatus(dueDate: string) {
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
  }

  // Due Date Colors
  const getDueDateStyle = (status: string) => {
    switch (status) {
      case "Overdue":
        return "bg-red-50 text-red-600";

      case "Due Soon":
        return "bg-orange-50 text-orange-600";

      default:
        return "bg-blue-50 text-blue-600";
    }
  };

  // Filter and Search Tasks
  const filteredTasks = tasks
    .filter((task) => {
      const matchesStatus =
        filter === "All" ||
        (filter === "Pending" && task.status !== "Completed") ||
        (filter === "Completed" && task.status === "Completed");

      const matchesPriority =
        priorityFilter === "All" ||
        task.priority === priorityFilter;

      const dueStatus = getDueDateStatus(task.dueDate);

      const matchesDueDate =
        dueFilter === "All" ||
        dueStatus === dueFilter;

      const searchTerm = search.toLowerCase().trim();

      const matchesSearch =
        task.title.toLowerCase().includes(searchTerm) ||
        task.description.toLowerCase().includes(searchTerm) ||
        task.project.toLowerCase().includes(searchTerm);

      return (
        matchesStatus &&
        matchesPriority &&
        matchesDueDate &&
        matchesSearch
      );
    })
    .sort((a, b) => {
      if (sortBy === "Newest") {
        return b.id - a.id;
      }

      if (sortBy === "Oldest") {
        return a.id - b.id;
      }

      return (
        new Date(a.dueDate).getTime() -
        new Date(b.dueDate).getTime()
      );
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

  // Reset All Filters
  const handleResetFilters = () => {
    setFilter("All");
    setPriorityFilter("All");
    setDueFilter("All");
    setSortBy("Newest");
    setSearch("");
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
        onAddComment={handleAddComment}
        onDeleteComment={handleDeleteComment}
      />
    );
  }

  return (
    <div className="min-h-full bg-gray-50 p-4 sm:p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            My Tasks
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage, organize and track all your tasks.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingTask(null);
            setIsModalOpen(true);
          }}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <Plus size={18} />
          Create Task
        </button>
      </div>

      {/* Task Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Tasks</p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                {totalTasks}
              </h2>
            </div>
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <ListFilter size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Completed</p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                {completedTasks}
              </h2>
            </div>
            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <CheckCircle2 size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">In Progress</p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                {inProgressTasks}
              </h2>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Clock3 size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Overdue</p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                {overdueTasks}
              </h2>
            </div>
            <div className="rounded-xl bg-red-50 p-3 text-red-600">
              <AlertCircle size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Completion Progress */}
      <div className="mb-6 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-gray-900">
              Overall Progress
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {completedTasks} of {totalTasks} tasks completed
            </p>
          </div>

          <span className="text-xl font-bold text-indigo-600">
            {completionPercentage}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-500"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>

      {/* Status Filters */}
      <div className="mb-4 flex flex-wrap gap-2">
        {(["All", "Pending", "Completed"] as const).map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              filter === item
                ? "bg-indigo-600 text-white"
                : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Search and Advanced Filters */}
      <div className="mb-5 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
        <div className="mb-4">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search by task, description or project..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {/* Priority Filter */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
              Priority
            </label>

            <select
              value={priorityFilter}
              onChange={(e) =>
                setPriorityFilter(e.target.value as PriorityFilter)
              }
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Due Date Filter */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
              Due Date
            </label>

            <select
              value={dueFilter}
              onChange={(e) =>
                setDueFilter(e.target.value as DueFilter)
              }
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
            >
              <option value="All">All Due Dates</option>
              <option value="Overdue">Overdue</option>
              <option value="Due Soon">Due Soon</option>
              <option value="Upcoming">Upcoming</option>
            </select>
          </div>

          {/* Sorting */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
              <span className="inline-flex items-center gap-1">
                <ArrowUpDown size={13} />
                Sort By
              </span>
            </label>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as SortOption)
              }
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
            >
              <option value="Newest">Newest First</option>
              <option value="Oldest">Oldest First</option>
              <option value="Due Date">Due Date</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-900">
              {filteredTasks.length}
            </span>{" "}
            of {totalTasks} tasks
          </p>

          <button
            onClick={handleResetFilters}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
          >
            Reset Filters
          </button>
        </div>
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
                className="cursor-pointer rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <h2 className="text-lg font-semibold text-gray-900">
                      {task.title}
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-gray-500">
                      {task.description}
                    </p>
                  </div>

                  <span
                    className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(
                      task.priority
                    )}`}
                  >
                    {task.priority} Priority
                  </span>
                </div>

                <div className="mt-5 flex flex-col justify-between gap-4 border-t border-gray-100 pt-4 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-gray-600">
                    {/* Status */}
                    <div
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="text-gray-400">Status:</span>

                      <select
                        value={task.status}
                        onChange={(e) =>
                          handleUpdateStatus(
                            task.id,
                            e.target.value as Task["status"]
                          )
                        }
                        className="rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-xs font-medium outline-none focus:border-indigo-500"
                      >
                        <option value="To Do">To Do</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>

                    {/* Due Date */}
                    <div className="flex items-center gap-2">
                      <CalendarDays
                        size={15}
                        className="text-gray-400"
                      />
                      <span>{task.dueDate}</span>
                    </div>

                    {/* Due Date Status */}
                    {task.status !== "Completed" && (
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${getDueDateStyle(
                          dueDateStatus
                        )}`}
                      >
                        {dueDateStatus}
                      </span>
                    )}

                    {/* Project */}
                    <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                      {task.project}
                    </span>

                    {/* Comments Count */}
                    <span className="text-xs text-gray-400">
                      {task.comments.length} Comments
                    </span>
                  </div>

                  {/* Actions */}
                  <div
                    className="flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => handleEditTask(task)}
                      className="rounded-lg p-2 text-indigo-600 transition hover:bg-indigo-50"
                      title="Edit Task"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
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
          <div className="rounded-xl border border-gray-200 bg-white px-5 py-16 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <Search size={24} />
            </div>

            <h3 className="font-semibold text-gray-900">
              No tasks found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try changing your search or filters.
            </p>

            <button
              onClick={handleResetFilters}
              className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Clear all filters
            </button>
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
