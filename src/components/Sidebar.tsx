
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  BarChart3,
  Settings,
  HelpCircle,
  Zap,
} from "lucide-react";

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

function Sidebar({ activePage, onNavigate }: SidebarProps) {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Projects", icon: FolderKanban },
    { name: "My Tasks", icon: CheckSquare },
    { name: "Team", icon: Users },
    { name: "Analytics", icon: BarChart3 },
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white flex flex-col p-5">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-indigo-600 p-2 rounded-xl">
          <Zap size={22} />
        </div>
        <h1 className="text-xl font-bold">TaskFlow</h1>
      </div>

      {/* Navigation */}
      <p className="text-xs text-slate-500 uppercase tracking-wider mb-4">
        Workspace
      </p>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.name;

          return (
            <button
              key={item.name}
              onClick={() => onNavigate(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}
      </nav>

      {/* Bottom Menu */}
      <div className="border-t border-slate-800 pt-5 space-y-2">
        <button className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white">
          <HelpCircle size={19} />
          Help & Support
        </button>

        <button className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white">
          <Settings size={19} />
          Settings
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
