
import { useMemo, useState, type FormEvent } from "react";
import {
  Search,
  HelpCircle,
  MessageCircle,
  Send,
  ChevronDown,
  ChevronUp,
  Ticket,
  Clock,
  CheckCircle2,
  Plus,
} from "lucide-react";

interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
}

interface SupportTicket {
  id: number;
  subject: string;
  category: string;
  description: string;
  priority: string;
  status: "Open" | "In Progress" | "Resolved";
  createdAt: string;
}

const faqs: FAQ[] = [
  {
    id: 1,
    question: "How do I create a new project?",
    answer:
      "Navigate to the Projects page and click Create Project. Enter the project name, description, deadline and status, then save.",
    category: "Projects",
  },
  {
    id: 2,
    question: "How can I edit or delete a project?",
    answer:
      "Open the Projects page. Use the Edit button to update project details or the Delete button to remove a project.",
    category: "Projects",
  },
  {
    id: 3,
    question: "How do I create a task?",
    answer:
      "Go to My Tasks and click the Create Task button. Add a title, description, priority, status and due date.",
    category: "Tasks",
  },
  {
    id: 4,
    question: "Can I update task status?",
    answer:
      "Yes. Open your task and use the status controls to change it between To Do, In Progress and Completed.",
    category: "Tasks",
  },
  {
    id: 5,
    question: "How do I add team members?",
    answer:
      "Open the Team page, click Add Member and enter the member's name, email, role and status.",
    category: "Team",
  },
  {
    id: 6,
    question: "Where can I view project analytics?",
    answer:
      "Navigate to Analytics from the sidebar to view task statistics, project progress and completion rates.",
    category: "Analytics",
  },
  {
    id: 7,
    question: "How do I change my profile settings?",
    answer:
      "Open Settings, update your profile information or preferences and click Save Changes.",
    category: "Account",
  },
  {
    id: 8,
    question: "Are my settings saved automatically?",
    answer:
      "Settings and application data in this demo are stored in your browser's LocalStorage. They remain available in the same browser unless its site data is cleared.",
    category: "Account",
  },
];

const categories = [
  "All",
  "Projects",
  "Tasks",
  "Team",
  "Analytics",
  "Account",
];

function HelpSupport() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [openFAQ, setOpenFAQ] = useState<number | null>(1);
  const [showTicketForm, setShowTicketForm] = useState(false);

  const [tickets, setTickets] = useState<SupportTicket[]>(() => {
    try {
      const saved = localStorage.getItem("taskflow-support-tickets");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    subject: "",
    category: "General",
    description: "",
    priority: "Medium",
  });

  const filteredFAQs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesSearch =
        faq.question.toLowerCase().includes(search.toLowerCase()) ||
        faq.answer.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || faq.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const saveTickets = (updatedTickets: SupportTicket[]) => {
    setTickets(updatedTickets);
    localStorage.setItem(
      "taskflow-support-tickets",
      JSON.stringify(updatedTickets)
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newTicket: SupportTicket = {
      id: Date.now(),
      ...form,
      status: "Open",
      createdAt: new Date().toISOString(),
    };

    saveTickets([newTicket, ...tickets]);

    setForm({
      subject: "",
      category: "General",
      description: "",
      priority: "Medium",
    });

    setShowTicketForm(false);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-7">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Help & Support
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Find answers or contact our support team.
        </p>
      </div>

      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-10 text-center text-white">
        <HelpCircle className="mx-auto mb-3" size={38} />
        <h2 className="text-2xl font-bold">How can we help you?</h2>
        <p className="mt-2 text-sm text-indigo-100">
          Search our FAQs or submit a support request.
        </p>

        <div className="relative mx-auto mt-6 max-w-xl">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search for answers..."
            className="w-full rounded-xl bg-white py-3.5 pl-12 pr-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Frequently Asked Questions
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Browse answers to common questions.
              </p>
            </div>
            <HelpCircle className="text-indigo-500" size={23} />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  category === item
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-slate-600 hover:bg-indigo-50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredFAQs.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                <Search className="mx-auto text-slate-300" size={30} />
                <p className="mt-3 font-medium text-slate-700">
                  No FAQs found
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Try a different search or category.
                </p>
              </div>
            ) : (
              filteredFAQs.map((faq) => (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <button
                    onClick={() =>
                      setOpenFAQ(openFAQ === faq.id ? null : faq.id)
                    }
                    className="flex w-full items-center justify-between gap-4 p-4 text-left"
                  >
                    <div>
                      <span className="text-xs font-semibold text-indigo-600">
                        {faq.category}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {faq.question}
                      </p>
                    </div>

                    {openFAQ === faq.id ? (
                      <ChevronUp
                        size={19}
                        className="shrink-0 text-slate-400"
                      />
                    ) : (
                      <ChevronDown
                        size={19}
                        className="shrink-0 text-slate-400"
                      />
                    )}
                  </button>

                  {openFAQ === faq.id && (
                    <div className="border-t border-slate-100 px-4 py-4 text-sm leading-6 text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <MessageCircle size={22} />
            </div>

            <h3 className="mt-4 font-bold text-slate-900">
              Still need help?
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Submit a support ticket and describe the issue you're facing.
            </p>

            <button
              onClick={() => setShowTicketForm(true)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Plus size={17} />
              Create Support Ticket
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <Ticket className="text-indigo-600" size={21} />
              <h3 className="font-bold text-slate-900">
                Support Overview
              </h3>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">
                  Total Tickets
                </span>
                <span className="font-bold text-slate-900">
                  {tickets.length}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Open Tickets</span>
                <span className="font-bold text-amber-600">
                  {tickets.filter((ticket) => ticket.status === "Open").length}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Resolved</span>
                <span className="font-bold text-green-600">
                  {tickets.filter(
                    (ticket) => ticket.status === "Resolved"
                  ).length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-5 flex items-center gap-3">
          <Ticket className="text-indigo-600" size={22} />
          <div>
            <h2 className="font-bold text-slate-900">My Support Tickets</h2>
            <p className="text-xs text-slate-500">
              Track your submitted requests.
            </p>
          </div>
        </div>

        {tickets.length === 0 ? (
          <div className="py-8 text-center">
            <MessageCircle
              className="mx-auto text-slate-300"
              size={32}
            />
            <p className="mt-3 text-sm text-slate-500">
              You haven't submitted any support tickets yet.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="font-semibold text-slate-800">
                    {ticket.subject}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    #{ticket.id} · {ticket.category} ·{" "}
                    {formatDate(ticket.createdAt)}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    {ticket.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-center">
                  {ticket.status === "Resolved" ? (
                    <CheckCircle2
                      size={16}
                      className="text-green-600"
                    />
                  ) : (
                    <Clock size={16} className="text-amber-600" />
                  )}
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      ticket.status === "Resolved"
                        ? "bg-green-50 text-green-700"
                        : ticket.status === "In Progress"
                          ? "bg-blue-50 text-blue-700"
                          : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {ticket.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {showTicketForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                Create Support Ticket
              </h2>
              <button
                type="button"
                onClick={() => setShowTicketForm(false)}
                className="rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-slate-100"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Subject
                </label>
                <input
                  required
                  minLength={4}
                  maxLength={100}
                  value={form.subject}
                  onChange={(event) =>
                    setForm({ ...form, subject: event.target.value })
                  }
                  placeholder="What do you need help with?"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(event) =>
                      setForm({ ...form, category: event.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-indigo-500"
                  >
                    <option>General</option>
                    <option>Projects</option>
                    <option>Tasks</option>
                    <option>Team</option>
                    <option>Account</option>
                    <option>Technical Issue</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Priority
                  </label>
                  <select
                    value={form.priority}
                    onChange={(event) =>
                      setForm({ ...form, priority: event.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-indigo-500"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Description
                </label>
                <textarea
                  required
                  minLength={10}
                  maxLength={1000}
                  rows={5}
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  placeholder="Describe your issue in detail..."
                  className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <Send size={17} />
                Submit Ticket
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default HelpSupport;
