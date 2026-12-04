
import { useEffect, useRef, useState } from "react";
import {
  Search,
  Bell,
  ChevronDown,
  X,
  User,
  Settings,
  LogOut,
  CheckCheck,
  Clock,
} from "lucide-react";

interface TopbarProps {
  search: string;
  onSearchChange: (value: string) => void;
}

function Topbar({ search, onSearchChange }: TopbarProps) {
  const [activeDropdown, setActiveDropdown] = useState<
    "notifications" | "profile" | null
  >(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const notifications = [
    {
      id: 1,
      title: "New task assigned",
      description: "You have a new task to complete.",
      time: "10 minutes ago",
    },
    {
      id: 2,
      title: "Project deadline approaching",
      description: "Your project deadline is coming soon.",
      time: "1 hour ago",
    },
    {
      id: 3,
      title: "Task completed",
      description: "A task has been marked as completed.",
      time: "Yesterday",
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = (
    dropdown: "notifications" | "profile"
  ) => {
    setActiveDropdown((current) =>
      current === dropdown ? null : dropdown
    );
  };

  const handleProfileAction = (action: string) => {
    setActiveDropdown(null);

    if (action === "Settings" || action === "My Profile") {
      window.alert(`${action} page will be available soon.`);
    }

    if (action === "Logout") {
      const confirmed = window.confirm(
        "Are you sure you want to logout?"
      );

      if (confirmed) {
        window.alert(
          "Logout functionality will be connected with authentication."
        );
      }
    }
  };

  return (
    <header
      ref={dropdownRef}
      className="relative mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
    >
      {/* Global Search */}
      <div className="relative w-full sm:max-w-md">
        <Search
          size={19}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search projects and tasks..."
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-10 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        />

        {search && (
          <button
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
          >
            <X size={17} />
          </button>
        )}
      </div>

      {/* Right Section */}
      <div className="flex items-center justify-between gap-4 sm:justify-end sm:gap-5">
        <p className="hidden text-sm text-slate-500 lg:block">
          {today}
        </p>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown("notifications")}
            aria-label="Notifications"
            aria-expanded={activeDropdown === "notifications"}
            className="relative rounded-xl border border-slate-200 bg-white p-3 transition hover:bg-slate-50"
          >
            <Bell size={20} className="text-slate-600" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          {activeDropdown === "notifications" && (
            <div className="absolute right-0 z-50 mt-3 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 p-4">
                <h3 className="font-semibold text-slate-800">
                  Notifications
                </h3>

                <span className="rounded-full bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-600">
                  {notifications.length} New
                </span>
              </div>

              <div className="max-h-80 overflow-y-auto">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className="flex gap-3 border-b border-slate-100 p-4 transition hover:bg-slate-50"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                      <Bell size={16} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800">
                        {notification.title}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {notification.description}
                      </p>

                      <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
                        <Clock size={12} />
                        {notification.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setActiveDropdown(null)}
                className="flex w-full items-center justify-center gap-2 p-3 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
              >
                <CheckCheck size={16} />
                Close notifications
              </button>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown("profile")}
            aria-expanded={activeDropdown === "profile"}
            className="flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-slate-100"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
              ST
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-slate-800">
                Shashi Thakur
              </p>
              <p className="text-xs text-slate-500">
                Administrator
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`text-slate-400 transition ${
                activeDropdown === "profile" ? "rotate-180" : ""
              }`}
            />
          </button>

          {activeDropdown === "profile" && (
            <div className="absolute right-0 z-50 mt-3 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-xl">
              <div className="border-b border-slate-100 px-4 py-3">
                <p className="text-sm font-semibold text-slate-800">
                  Shashi Thakur
                </p>
                <p className="text-xs text-slate-500">
                  Administrator
                </p>
              </div>

              <button
                onClick={() => handleProfileAction("My Profile")}
                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50"
              >
                <User size={17} />
                My Profile
              </button>

              <button
                onClick={() => handleProfileAction("Settings")}
                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50"
              >
                <Settings size={17} />
                Settings
              </button>

              <div className="my-1 border-t border-slate-100" />

              <button
                onClick={() => handleProfileAction("Logout")}
                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Topbar;
