
import {
  Activity,
  CheckCircle2,
  Clock3,
  AlertCircle,
  FolderKanban,
  ListTodo,
  TrendingUp,
  Target,
} from "lucide-react";

interface Project {
  title: string;
  description: string;
  progress: number;
  deadline: string;
  color: string;
  status: string;
}

interface Task {
  id: number;
  title: string;
  status: "To Do" | "In Progress" | "Completed";
  priority?: "Low" | "Medium" | "High";
  dueDate?: string;
  project?: string;
}

interface AnalyticsProps {
  projects: Project[];
  tasks: Task[];
}

function Analytics({ projects, tasks }: AnalyticsProps) {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const todoTasks = tasks.filter(
    (task) => task.status === "To Do"
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const completionRate =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  const totalProjects = projects.length;

  const completedProjects = projects.filter(
    (project) =>
      project.status === "Completed" || project.progress >= 100
  ).length;

  const averageProgress =
    totalProjects > 0
      ? Math.round(
          projects.reduce(
            (total, project) => total + project.progress,
            0
          ) / totalProjects
        )
      : 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const overdueTasks = tasks.filter((task) => {
    if (!task.dueDate || task.status === "Completed") return false;

    const dueDate = new Date(`${task.dueDate}T00:00:00`);

    return (
      !Number.isNaN(dueDate.getTime()) &&
      dueDate < today
    );
  }).length;

  const priorityCounts = {
    High: tasks.filter((task) => task.priority === "High").length,
    Medium: tasks.filter((task) => task.priority === "Medium").length,
    Low: tasks.filter((task) => task.priority === "Low").length,
  };

  const maxPriority = Math.max(
    priorityCounts.High,
    priorityCounts.Medium,
    priorityCounts.Low,
    1
  );

  const statusData = [
    {
      label: "Completed",
      count: completedTasks,
      color: "bg-emerald-500",
      light: "bg-emerald-50",
      text: "text-emerald-600",
    },
    {
      label: "In Progress",
      count: inProgressTasks,
      color: "bg-blue-500",
      light: "bg-blue-50",
      text: "text-blue-600",
    },
    {
      label: "To Do",
      count: todoTasks,
      color: "bg-amber-500",
      light: "bg-amber-50",
      text: "text-amber-600",
    },
  ];

  const getProjectColor = (progress: number) => {
    if (progress >= 75) return "bg-emerald-500";
    if (progress >= 40) return "bg-indigo-500";
    return "bg-amber-500";
  };

  const statCards = [
    {
      title: "Total Tasks",
      value: totalTasks,
      subtitle: "All tasks in your workspace",
      icon: ListTodo,
      iconStyle: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Completed Tasks",
      value: completedTasks,
      subtitle: `${completionRate}% completion rate`,
      icon: CheckCircle2,
      iconStyle: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Pending Tasks",
      value: pendingTasks,
      subtitle: "Tasks still to be completed",
      icon: Clock3,
      iconStyle: "bg-amber-50 text-amber-600",
    },
    {
      title: "Overdue Tasks",
      value: overdueTasks,
      subtitle: "Past their due date",
      icon: AlertCircle,
      iconStyle: "bg-red-50 text-red-600",
    },
  ];

  return (
    <div className="min-h-full space-y-7 bg-gray-50 p-4 sm:p-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-indigo-600">
          <Activity size={19} />
          <span className="text-sm font-semibold">
            Performance Overview
          </span>
        </div>

        <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
          Analytics
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Track your tasks, monitor project progress and understand your productivity.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {card.title}
                  </p>
                  <h2 className="mt-3 text-3xl font-bold text-gray-900">
                    {card.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${card.iconStyle}`}>
                  <Icon size={23} />
                </div>
              </div>

              <p className="mt-4 text-xs text-gray-400">
                {card.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Main Analytics */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Task Status */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-gray-900">
                Task Status
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Distribution of your tasks
              </p>
            </div>

            <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
              <Activity size={19} />
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-8 sm:flex-row">
            <div
              className="relative flex h-48 w-48 shrink-0 items-center justify-center rounded-full"
              style={{
                background:
                  totalTasks > 0
                    ? `conic-gradient(
                        #10b981 0% ${(completedTasks / totalTasks) * 100}%,
                        #3b82f6 ${(completedTasks / totalTasks) * 100}% ${((completedTasks + inProgressTasks) / totalTasks) * 100}%,
                        #f59e0b ${((completedTasks + inProgressTasks) / totalTasks) * 100}% 100%
                      )`
                    : "#e5e7eb",
              }}
            >
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-3xl font-bold text-gray-900">
                  {totalTasks}
                </span>
                <span className="text-xs text-gray-500">
                  Total Tasks
                </span>
              </div>
            </div>

            <div className="w-full space-y-5">
              {statusData.map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`h-3 w-3 rounded-full ${item.color}`} />
                      <span className="text-sm text-gray-600">
                        {item.label}
                      </span>
                    </div>

                    <span className="text-sm font-bold text-gray-900">
                      {item.count}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{
                        width: `${
                          totalTasks > 0
                            ? (item.count / totalTasks) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Priority Distribution */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-gray-900">
                Task Priority
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Tasks grouped by priority
              </p>
            </div>

            <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
              <Target size={19} />
            </div>
          </div>

          <div className="mt-8 space-y-7">
            {[
              {
                label: "High Priority",
                value: priorityCounts.High,
                color: "bg-red-500",
                text: "text-red-600",
              },
              {
                label: "Medium Priority",
                value: priorityCounts.Medium,
                color: "bg-amber-500",
                text: "text-amber-600",
              },
              {
                label: "Low Priority",
                value: priorityCounts.Low,
                color: "bg-emerald-500",
                text: "text-emerald-600",
              },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">
                    {item.label}
                  </span>

                  <span className={`text-sm font-bold ${item.text}`}>
                    {item.value} tasks
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                    style={{
                      width: `${
                        (item.value / maxPriority) * 100
                      }%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-gray-50 p-4">
            <p className="text-sm font-medium text-gray-700">
              Priority Overview
            </p>
            <p className="mt-1 text-xs leading-relaxed text-gray-500">
              You have {priorityCounts.High} high-priority tasks,
              {` ${priorityCounts.Medium} medium-priority tasks `}
              and {priorityCounts.Low} low-priority tasks.
            </p>
          </div>
        </div>
      </div>

      {/* Project Progress */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-gray-900">
              Project Progress
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Progress across all your projects
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-indigo-600">
            <FolderKanban size={17} />
            <span className="text-sm font-semibold">
              {totalProjects} Projects
            </span>
          </div>
        </div>

        {projects.length > 0 ? (
          <div className="mt-7 space-y-6">
            {projects.map((project, index) => (
              <div key={`${project.title}-${index}`}>
                <div className="mb-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-400">
                      {project.status}
                    </p>
                  </div>

                  <span className="text-sm font-bold text-gray-700">
                    {project.progress}%
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${getProjectColor(
                      project.progress
                    )}`}
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, project.progress)
                      )}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-gray-500">
            No projects available yet.
          </p>
        )}
      </div>

      {/* Overall Performance */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <TrendingUp size={22} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">
                Task Completion Rate
              </h2>
              <p className="text-sm text-gray-500">
                Your overall task performance
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-end justify-between">
            <h3 className="text-4xl font-bold text-indigo-600">
              {completionRate}%
            </h3>
            <span className="text-sm text-gray-500">
              {completedTasks} / {totalTasks} completed
            </span>
          </div>

          <div className="mt-4 h-3 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <FolderKanban size={22} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">
                Project Performance
              </h2>
              <p className="text-sm text-gray-500">
                Overall project completion
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-end justify-between">
            <h3 className="text-4xl font-bold text-emerald-600">
              {averageProgress}%
            </h3>
            <span className="text-sm text-gray-500">
              {completedProjects} / {totalProjects} completed
            </span>
          </div>

          <div className="mt-4 h-3 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${averageProgress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
