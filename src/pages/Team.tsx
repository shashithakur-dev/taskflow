
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  Plus,
  Search,
  Users,
  Pencil,
  Trash2,
  Mail,
  Briefcase,
  X,
} from "lucide-react";

interface TeamMember {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Inactive";
  tasksAssigned: number;
}

const initialMembers: TeamMember[] = [
  {
    id: 1,
    name: "Alex Morgan",
    email: "alex@example.com",
    role: "Project Manager",
    status: "Active",
    tasksAssigned: 12,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "UI/UX Designer",
    status: "Active",
    tasksAssigned: 8,
  },
  {
    id: 3,
    name: "David Wilson",
    email: "david@example.com",
    role: "Frontend Developer",
    status: "Active",
    tasksAssigned: 10,
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@example.com",
    role: "Backend Developer",
    status: "Inactive",
    tasksAssigned: 5,
  },
];

const emptyForm = {
  name: "",
  email: "",
  role: "Frontend Developer",
  status: "Active" as "Active" | "Inactive",
  tasksAssigned: 0,
};

function Team() {
  const [members, setMembers] = useState<TeamMember[]>(() => {
    try {
      const saved = localStorage.getItem("taskflow-team");
      return saved ? JSON.parse(saved) : initialMembers;
    } catch {
      return initialMembers;
    }
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem("taskflow-team", JSON.stringify(members));
  }, [members]);

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(search.toLowerCase()) ||
        member.email.toLowerCase().includes(search.toLowerCase()) ||
        member.role.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || member.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [members, search, filter]);

  const activeMembers = members.filter(
    (member) => member.status === "Active"
  ).length;

  const totalTasks = members.reduce(
    (total, member) => total + member.tasksAssigned,
    0
  );

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setIsModalOpen(true);
  };

  const openEditModal = (member: TeamMember) => {
    setEditingId(member.id);
    setForm({
      name: member.name,
      email: member.email,
      role: member.role,
      status: member.status,
      tasksAssigned: member.tasksAssigned,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim()) return;

    if (editingId !== null) {
      setMembers((current) =>
        current.map((member) =>
          member.id === editingId
            ? { ...member, ...form }
            : member
        )
      );
    } else {
      const newMember: TeamMember = {
        id: Date.now(),
        ...form,
      };

      setMembers((current) => [...current, newMember]);
    }

    setIsModalOpen(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  const deleteMember = (id: number) => {
    if (!window.confirm("Are you sure you want to delete this member?")) {
      return;
    }

    setMembers((current) =>
      current.filter((member) => member.id !== id)
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Team Members</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your team and track member assignments.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          <Plus size={18} />
          Add Member
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Members</p>
            <Users className="text-indigo-600" size={21} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            {members.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Active Members</p>
            <span className="h-3 w-3 rounded-full bg-green-500" />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            {activeMembers}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Assigned Tasks</p>
            <Briefcase className="text-purple-600" size={21} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            {totalTasks}
          </h2>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search members..."
            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
          />
        </div>

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
        >
          <option value="All">All Members</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {filteredMembers.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
          <Users className="mx-auto text-gray-400" size={36} />
          <h3 className="mt-3 font-semibold text-gray-800">
            No team members found
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Try changing your search or add a new member.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="rounded-xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
                  {member.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    member.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {member.status}
                </span>
              </div>

              <h3 className="mt-4 font-semibold text-gray-900">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-indigo-600">{member.role}</p>

              <div className="mt-4 space-y-3 border-t border-gray-100 pt-4">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Mail size={16} />
                  <span className="truncate">{member.email}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Assigned Tasks</span>
                  <span className="font-semibold text-gray-800">
                    {member.tasksAssigned}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex gap-2 border-t border-gray-100 pt-4">
                <button
                  onClick={() => openEditModal(member)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  <Pencil size={15} />
                  Edit
                </button>

                <button
                  onClick={() => deleteMember(member.id)}
                  className="flex items-center justify-center rounded-lg border border-red-100 px-4 py-2 text-red-600 hover:bg-red-50"
                  aria-label={`Delete ${member.name}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsModalOpen(false);
            }
          }}
        >
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                {editingId !== null ? "Edit Member" : "Add Team Member"}
              </h2>

              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  required
                  minLength={2}
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Enter full name"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  placeholder="Enter email address"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Role
                </label>
                <select
                  value={form.role}
                  onChange={(event) =>
                    setForm({ ...form, role: event.target.value })
                  }
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                >
                  <option>Project Manager</option>
                  <option>UI/UX Designer</option>
                  <option>Frontend Developer</option>
                  <option>Backend Developer</option>
                  <option>Full Stack Developer</option>
                  <option>QA Engineer</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        status: event.target.value as "Active" | "Inactive",
                      })
                    }
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Assigned Tasks
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.tasksAssigned}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        tasksAssigned: Math.max(
                          0,
                          Number(event.target.value)
                        ),
                      })
                    }
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 rounded-lg border border-gray-200 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-indigo-600 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
                >
                  {editingId !== null ? "Save Changes" : "Add Member"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Team;
