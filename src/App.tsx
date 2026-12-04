import Tasks from "./pages/Tasks";
import { useState, useEffect } from "react";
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

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProjectIndex, setEditingProjectIndex] = useState<number | null>(null);

  // Load projects from localStorage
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

  // Save projects whenever they change
  useEffect(() => {
    localStorage.setItem("taskflow_projects", JSON.stringify(projects));
  }, [projects]);

  // Delete project
  const handleDeleteProject = (index: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    setProjects((previousProjects) =>
      previousProjects.filter((_, i) => i !== index)
    );
  };

  // Open edit modal
  const handleEditProject = (index: number) => {
    setEditingProjectIndex(index);
    setIsModalOpen(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProjectIndex(null);
  };

  // Create or update project
  const handleCreateProject = (newProject: {
    title: string;
    description: string;
    deadline: string;
    status: string;
  }) => {
    const formattedDeadline = new Date(
      newProject.deadline + "T00:00:00"
    ).toLocaleDateString("en-US", {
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

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="flex-1 p-8">
        <Topbar />

        {/* Dashboard Page */}
        {activePage === "Dashboard" && (
          <>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-900">
                Welcome back!
              </h1>

              <p className="text-slate-500 mt-2">
                Here's what's happening with your projects today.
              </p>
            </div>

            {/* Dashboard Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-slate-500 text-sm">Total Projects</p>
                <h2 className="text-3xl font-bold mt-3">
                  {projects.length + 9}
                </h2>
                <p className="text-green-600 text-sm mt-2">
                  +2 this month
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-slate-500 text-sm">Total Tasks</p>
                <h2 className="text-3xl font-bold mt-3">48</h2>
                <p className="text-green-600 text-sm mt-2">
                  +8 this week
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-slate-500 text-sm">Completed Tasks</p>
                <h2 className="text-3xl font-bold mt-3">32</h2>
                <p className="text-green-600 text-sm mt-2">
                  67% completion
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-slate-500 text-sm">Team Members</p>
                <h2 className="text-3xl font-bold mt-3">8</h2>
                <p className="text-indigo-600 text-sm mt-2">
                  Active members
                </p>
              </div>
            </div>

            {/* Project Overview */}
            <div className="mt-10">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Recent Projects
                  </h2>

                  <p className="text-slate-500 text-sm mt-1">
                    Track your team's latest work.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setEditingProjectIndex(null);
                    setIsModalOpen(true);
                  }}
                  className="bg-indigo-600 text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-indigo-700"
                >
                  + Create Project
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {projects.map((project, index) => (
                  <ProjectCard
                    key={`${project.title}-${index}`}
                    {...project}
                    onEdit={() => handleEditProject(index)}
                    onDelete={() => handleDeleteProject(index)}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {/* Tasks Page */}
        {activePage === "My Tasks" && <Tasks />}

        {/* Other Pages */}
        {activePage !== "Dashboard" && activePage !== "My Tasks" && (
          <div className="mt-8">
            <h1 className="text-2xl font-bold text-slate-900">
              {activePage}
            </h1>
            <p className="mt-2 text-slate-500">
              This page is coming soon.
            </p>
          </div>
        )}
      </main>

      {/* Create / Edit Project Modal */}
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
