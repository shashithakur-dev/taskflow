import { useEffect, useState } from "react";
import {
  FolderKanban,
  ListTodo,
  CheckCircle2,
  Users,
  Plus,
  ArrowUpRight,
  TrendingUp,
  Search,
} from "lucide-react";


import HelpSupport from "./pages/HelpSupport";
import Settings from "./pages/Settings";
import Tasks from "./pages/Tasks";
import Analytics from "./pages/Analytics";
import Team from "./pages/Team";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import ProjectCard from "./components/ProjectCard";
import CreateProjectModal from "./components/CreateProjectModal";

interface Project {
  title: string;
  description: string;
  progress: number;
  deadline: string;
  color: string;
  status: string;
}

interface StoredTask {
  id: number;
  title: string;
  status: "To Do" | "In Progress" | "Completed";
  priority?: "Low" | "Medium" | "High";
  dueDate?: string;
  project?: string;
}

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProjectIndex, setEditingProjectIndex] =
    useState<number | null>(null);
  const [search, setSearch] = useState("");

  const [projects, setProjects] = useState<Project[]>(() => {
    const savedProjects = localStorage.getItem("taskflow_projects");

    if (savedProjects) {
      try {
        return JSON.parse(savedProjects) as Project[];
      } catch {
        localStorage.removeItem("taskflow_projects");
      }
    }

    return [
      {
        title: "Website Redesign",
        description: "Redesigning the company website.",
        progress: 75,
        deadline: "Dec 20, 2026",
        color: "bg-indigo-100",
        status: "In Progress",
      },
      {
        title: "Mobile Application",
        description: "Building a modern mobile application.",
        progress: 45,
        deadline: "Dec 25, 2026",
        color: "bg-purple-100",
        status: "In Progress",
      },
      {
        title: "Marketing Campaign",
        description: "Planning the next marketing campaign.",
        progress: 90,
        deadline: "Dec 15, 2026",
        color: "bg-emerald-100",
        status: "Almost Done",
      },
    ];
  });

  const [tasks, setTasks] = useState<StoredTask[]>([]);

  useEffect(() => {
    localStorage.setItem("taskflow_projects", JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    const loadTasks = () => {
      try {
        const savedTasks = localStorage.getItem("taskflow_tasks");
        const parsedTasks = savedTasks
          ? (JSON.parse(savedTasks) as StoredTask[])
          : [];

        setTasks(Array.isArray(parsedTasks) ? parsedTasks : []);
      } catch {
        setTasks([]);
      }
    };

    loadTasks();

    window.addEventListener("storage", loadTasks);
    window.addEventListener("taskflow-tasks-updated", loadTasks);

    return () => {
      window.removeEventListener("storage", loadTasks);
      window.removeEventListener("taskflow-tasks-updated", loadTasks);
    };
  }, [activePage]);

  const searchTerm = search.trim().toLowerCase();

  const filteredProjects = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) =>
      `${project.title} ${project.description} ${project.status}`
        .toLowerCase()
        .includes(searchTerm)
    );

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const completionRate =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  const averageProgress =
    projects.length > 0
      ? Math.round(
        projects.reduce(
          (total, project) => total + project.progress,
          0
        ) / projects.length
      )
      : 0;

  const completedProjects = projects.filter(
    (project) =>
      project.status === "Completed" || project.progress === 100
  ).length;

  const handleDeleteProject = (index: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    setProjects((previousProjects) =>
      previousProjects.filter((_, i) => i !== index)
    );
  };

  const handleEditProject = (index: number) => {
    setEditingProjectIndex(index);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProjectIndex(null);
  };

  const handleCreateProject = (newProject: {
    title: string;
    description: string;
    deadline: string;
    status: string;
  }) => {
    const parsedDeadline = new Date(
      `${newProject.deadline}T00:00:00`
    );

    const formattedDeadline = Number.isNaN(parsedDeadline.getTime())
      ? newProject.deadline
      : parsedDeadline.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

    if (editingProjectIndex !== null) {
      setProjects((previousProjects) =>
        previousProjects.map((project, index) =>
          index === editingProjectIndex
            ? {
              ...project,
              ...newProject,
              deadline: formattedDeadline,
            }
            : project
        )
      );

      handleCloseModal();
      return;
    }

    const project: Project = {
      ...newProject,
      progress: 0,
      deadline: formattedDeadline,
      color: "bg-indigo-100",
    };

    setProjects((previousProjects) => [
      project,
      ...previousProjects,
    ]);

    handleCloseModal();
  };

  const openCreateModal = () => {
    setEditingProjectIndex(null);
    setIsModalOpen(true);
  };

  const renderProjectCards = (items: typeof filteredProjects) => {
    if (items.length === 0) {
      return (
        <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <Search size={36} className="mx-auto text-slate-300" />

          <h3 className="mt-4 font-semibold text-slate-800">
            {searchTerm ? "No matching projects" : "No projects yet"}
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            {searchTerm
              ? "Try another search term."
              : "Create your first project to get started."}
          </p>

          {!searchTerm && (
            <button
              onClick={openCreateModal}
              className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Create Project
            </button>
          )}
        </div>
      );
    }

    return items.map(({ project, index }) => (
      <ProjectCard
        key={`${project.title}-${index}`}
        {...project}
        onEdit={() => handleEditProject(index)}
        onDelete={() => handleDeleteProject(index)}
      />
    ));
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <Topbar
          search={search}
          onSearchChange={setSearch}
        />

        {/* Dashboard */}
        {activePage === "Dashboard" && (
          <>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                  Welcome back!
                </h1>

                <p className="mt-2 text-sm text-slate-500 sm:text-base">
                  Here's what's happening with your projects today.
                </p>
              </div>

              <button
                onClick={openCreateModal}
                className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                <Plus size={18} />
                Create Project
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <FolderKanban size={22} />
                  </div>
                  <ArrowUpRight size={18} className="text-slate-300" />
                </div>

                <p className="mt-5 text-sm text-slate-500">
                  Total Projects
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {projects.length}
                </h2>
                <p className="mt-2 text-xs text-slate-400">
                  {completedProjects} completed projects
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <ListTodo size={22} />
                  </div>
                  <ArrowUpRight size={18} className="text-slate-300" />
                </div>

                <p className="mt-5 text-sm text-slate-500">
                  Total Tasks
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {totalTasks}
                </h2>
                <p className="mt-2 text-xs text-slate-400">
                  {pendingTasks} tasks remaining
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <CheckCircle2 size={22} />
                  </div>
                  <TrendingUp size={18} className="text-emerald-500" />
                </div>

                <p className="mt-5 text-sm text-slate-500">
                  Completed Tasks
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {completedTasks}
                </h2>
                <p className="mt-2 text-xs text-slate-400">
                  {completionRate}% completion rate
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                  <Users size={22} />
                </div>

                <p className="mt-5 text-sm text-slate-500">
                  Average Project Progress
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {averageProgress}%
                </h2>
                <p className="mt-2 text-xs text-slate-400">
                  Across all projects
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Overall Project Progress
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Your team's progress across all projects.
                  </p>
                </div>

                <span className="text-2xl font-bold text-indigo-600">
                  {averageProgress}%
                </span>
              </div>

              <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                  style={{ width: `${averageProgress}%` }}
                />
              </div>

              <div className="mt-3 flex justify-between text-xs text-slate-400">
                <span>{completedProjects} completed</span>
                <span>{projects.length} total projects</span>
              </div>
            </div>

            <div className="mt-10">
              <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    {searchTerm ? "Matching Projects" : "Recent Projects"}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {searchTerm
                      ? `${filteredProjects.length} matching projects`
                      : "Track your team's latest work."}
                  </p>
                </div>

                <button
                  onClick={() => setActivePage("Projects")}
                  className="text-left text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  View all projects
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {renderProjectCards(
                  searchTerm
                    ? filteredProjects
                    : filteredProjects.slice(0, 6)
                )}
              </div>
            </div>
          </>
        )}

        {/* Tasks */}
        {activePage === "My Tasks" && (
          <Tasks
            searchTerm={search}
            onSearchChange={setSearch}
          />
        )}

        {/* Projects */}
        {activePage === "Projects" && (
          <div>
            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  All Projects
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  {filteredProjects.length} projects found
                </p>
              </div>

              <button
                onClick={openCreateModal}
                className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <Plus size={18} />
                Create Project
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {renderProjectCards(filteredProjects)}
            </div>
          </div>
        )}

        {/* Analytics */}
        {activePage === "Analytics" && (
          <Analytics projects={projects} tasks={tasks} />
        )}

        {/* Team */}
        {activePage === "Team" && <Team />}

        {/* Settings */}
        {activePage === "Settings" && <Settings />}

        {/* Help & Support */}
        {activePage === "Help & Support" && <HelpSupport />}

        {/* Other Pages */}
        {activePage !== "Dashboard" &&
          activePage !== "My Tasks" &&
          activePage !== "Projects" &&
          activePage !== "Analytics" &&
          activePage !== "Team" &&
          activePage !== "Settings" &&
          activePage !== "Help & Support" && (
            <div className="mt-8 rounded-2xl bg-white p-8">
              <h1 className="text-2xl font-bold text-slate-900">
                {activePage}
              </h1>
              <p className="mt-2 text-slate-500">
                This page is coming soon.
              </p>
            </div>
          )}
      </main>

      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onCreate={handleCreateProject}
        project={
          editingProjectIndex !== null
            ? projects[editingProjectIndex]
            : null
        }
      />
    </div>
  );
}

export default App;
