
import { Search, Bell, ChevronDown } from "lucide-react";

function Topbar() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

      {/* Search Bar */}
      <div className="relative w-full sm:max-w-md">
        <Search
          size={19}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          placeholder="Search anything..."
          className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">

        <p className="hidden lg:block text-sm text-slate-500">
          {today}
        </p>

        {/* Notifications */}
        <button className="relative p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">
          <Bell size={20} className="text-slate-600" />

          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
            ST
          </div>

          <div className="hidden sm:block text-left">
            <p className="text-sm font-semibold text-slate-800">
              Shashi Thakur
            </p>
            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>

          <ChevronDown size={16} className="text-slate-400" />

        </button>

      </div>
    </header>
  );
}

export default Topbar;
