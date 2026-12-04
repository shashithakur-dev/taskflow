
import { useEffect, useState, type FormEvent } from "react";
import {
  User,
  Bell,
  Palette,
  Shield,
  Save,
  RotateCcw,
  Check,
} from "lucide-react";

interface SettingsData {
  fullName: string;
  email: string;
  role: string;
  bio: string;
  emailNotifications: boolean;
  taskReminders: boolean;
  projectUpdates: boolean;
  weeklyReports: boolean;
  language: string;
  timezone: string;
  theme: "Light" | "Dark" | "System";
}

const defaultSettings: SettingsData = {
  fullName: "Shashi Thakur",
  email: "shashi@example.com",
  role: "Full Stack Developer",
  bio: "Working on projects and managing tasks with TaskFlow.",
  emailNotifications: true,
  taskReminders: true,
  projectUpdates: true,
  weeklyReports: false,
  language: "English",
  timezone: "Asia/Kolkata",
  theme: "Light",
};

function Settings() {
  const [settings, setSettings] = useState<SettingsData>(() => {
    try {
      const saved = localStorage.getItem("taskflow-settings");
      return saved
        ? { ...defaultSettings, ...JSON.parse(saved) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [savedMessage, setSavedMessage] = useState(false);

  useEffect(() => {
    if (!savedMessage) return;

    const timeout = window.setTimeout(() => {
      setSavedMessage(false);
    }, 2500);

    return () => window.clearTimeout(timeout);
  }, [savedMessage]);

  const updateSetting = <K extends keyof SettingsData>(
    key: K,
    value: SettingsData[K]
  ) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    localStorage.setItem(
      "taskflow-settings",
      JSON.stringify(settings)
    );

    setSavedMessage(true);
  };

  const handleReset = () => {
    if (!window.confirm("Reset all settings to their default values?")) {
      return;
    }

    setSettings(defaultSettings);
    localStorage.setItem(
      "taskflow-settings",
      JSON.stringify(defaultSettings)
    );
    setSavedMessage(true);
  };

  const Toggle = ({
    label,
    description,
    checked,
    onChange,
  }: {
    label: string;
    description: string;
    checked: boolean;
    onChange: (value: boolean) => void;
  }) => (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-4 last:border-0">
      <div>
        <p className="text-sm font-semibold text-slate-800">{label}</p>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-indigo-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your account, preferences and notifications.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <User size={21} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">
                Profile Information
              </h2>
              <p className="text-xs text-slate-500">
                Update your personal details.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Full Name
              </label>
              <input
                required
                value={settings.fullName}
                onChange={(event) =>
                  updateSetting("fullName", event.target.value)
                }
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email Address
              </label>
              <input
                required
                type="email"
                value={settings.email}
                onChange={(event) =>
                  updateSetting("email", event.target.value)
                }
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Job Title
              </label>
              <input
                value={settings.role}
                onChange={(event) =>
                  updateSetting("role", event.target.value)
                }
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Bio
              </label>
              <input
                value={settings.bio}
                onChange={(event) =>
                  updateSetting("bio", event.target.value)
                }
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <Bell size={21} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">
                Notifications
              </h2>
              <p className="text-xs text-slate-500">
                Choose which notifications you want to receive.
              </p>
            </div>
          </div>

          <Toggle
            label="Email Notifications"
            description="Receive important updates by email."
            checked={settings.emailNotifications}
            onChange={(value) =>
              updateSetting("emailNotifications", value)
            }
          />

          <Toggle
            label="Task Reminders"
            description="Get reminders about upcoming deadlines."
            checked={settings.taskReminders}
            onChange={(value) =>
              updateSetting("taskReminders", value)
            }
          />

          <Toggle
            label="Project Updates"
            description="Receive updates when project details change."
            checked={settings.projectUpdates}
            onChange={(value) =>
              updateSetting("projectUpdates", value)
            }
          />

          <Toggle
            label="Weekly Reports"
            description="Receive a weekly summary of your productivity."
            checked={settings.weeklyReports}
            onChange={(value) =>
              updateSetting("weeklyReports", value)
            }
          />
        </section>

        {/* Preferences */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <Palette size={21} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">
                Preferences
              </h2>
              <p className="text-xs text-slate-500">
                Customize your application experience.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Language
              </label>
              <select
                value={settings.language}
                onChange={(event) =>
                  updateSetting("language", event.target.value)
                }
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              >
                <option>English</option>
                <option>Hindi</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Timezone
              </label>
              <select
                value={settings.timezone}
                onChange={(event) =>
                  updateSetting("timezone", event.target.value)
                }
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              >
                <option value="Asia/Kolkata">India (IST)</option>
                <option value="Europe/London">London (GMT)</option>
                <option value="America/New_York">New York (EST)</option>
                <option value="Asia/Dubai">Dubai (GST)</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Appearance
              </label>
              <select
                value={settings.theme}
                onChange={(event) =>
                  updateSetting(
                    "theme",
                    event.target.value as SettingsData["theme"]
                  )
                }
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              >
                <option value="Light">Light</option>
                <option value="Dark">Dark</option>
                <option value="System">System Default</option>
              </select>
              <p className="mt-2 text-xs text-slate-400">
                Theme preference is saved; visual theme switching will be added separately.
              </p>
            </div>
          </div>
        </section>

        {/* Security */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <Shield size={21} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">
                Account Security
              </h2>
              <p className="text-xs text-slate-500">
                Your account preferences are stored locally in this demo.
              </p>
            </div>
          </div>

          <p className="mt-4 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
            This demo does not use a backend authentication system.
            Password management and account security will be implemented
            when backend authentication is added.
          </p>
        </section>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw size={16} />
            Reset Defaults
          </button>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            {savedMessage ? <Check size={17} /> : <Save size={17} />}
            {savedMessage ? "Settings Saved" : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Settings;
