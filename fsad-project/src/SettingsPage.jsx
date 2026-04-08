import React, { useMemo, useState } from "react";

const SettingsPage = () => {
  const initialSettings = useMemo(() => {
    const storedSettings = localStorage.getItem("projectSettings");
    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;

    if (storedSettings) {
      const parsed = JSON.parse(storedSettings);
      return {
        theme: parsed.theme || "light",
        notifications: typeof parsed.notifications === "boolean" ? parsed.notifications : true,
        email: parsed.email || user?.email || "sanjay@example.com",
        language: parsed.language || "english",
      };
    }

    return {
      theme: "light",
      notifications: true,
      email: user?.email || "sanjay@example.com",
      language: "english",
    };
  }, []);

  const [settings, setSettings] = useState(initialSettings);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = () => {
    localStorage.setItem("projectSettings", JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="font-abel text-4xl text-on-surface mb-2">Settings</h2>
        <p className="font-['Source_Sans_3'] text-slate-500">
          Control your profile, preferences, and notifications.
        </p>
      </div>

      {saved && (
        <div className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-emerald-700 text-sm font-['Source_Sans_3']">
          Settings saved successfully.
        </div>
      )}

      <div className="space-y-6">
        <section className="bg-white border border-slate-100 rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
          <h3 className="font-abel text-2xl text-on-surface mb-6">Profile</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-slate-400 font-['Source_Sans_3'] mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-['Source_Sans_3']"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-slate-400 font-['Source_Sans_3'] mb-2">
                Language
              </label>
              <select
                name="language"
                value={settings.language}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-['Source_Sans_3']"
              >
                <option value="english">English</option>
                <option value="spanish">Spanish</option>
                <option value="french">French</option>
                <option value="german">German</option>
              </select>
            </div>
          </div>
        </section>

        <section className="bg-white border border-slate-100 rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
          <h3 className="font-abel text-2xl text-on-surface mb-6">Preferences</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-slate-400 font-['Source_Sans_3'] mb-2">
                Theme
              </label>
              <select
                name="theme"
                value={settings.theme}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-['Source_Sans_3']"
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="auto">Auto</option>
              </select>
            </div>

            <div className="rounded-2xl bg-[#f2f3ff] border border-slate-200 px-4 py-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-700 font-['Source_Sans_3']">Enable Notifications</p>
                  <p className="text-xs text-slate-500 font-['Source_Sans_3']">Receive reminders about lessons and deadlines</p>
                </div>

                <button
                  type="button"
                  aria-label="Toggle notifications"
                  onClick={() => setSettings((prev) => ({ ...prev, notifications: !prev.notifications }))}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                    settings.notifications ? "bg-primary" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                      settings.notifications ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-4 bg-[#f2f3ff] border border-slate-200 rounded-3xl p-6">
          <div>
            <p className="font-abel text-2xl text-on-surface">Save Changes</p>
            <p className="font-['Source_Sans_3'] text-slate-600">Apply your updated preferences to your account.</p>
          </div>

          <button
            onClick={handleSave}
            className="px-6 py-3 rounded-2xl primary-gradient text-white font-['Source_Sans_3'] font-semibold shadow-[0_8px_20px_rgba(70,72,212,0.25)] hover:-translate-y-0.5 transition-transform"
          >
            Save Settings
          </button>
        </section>
      </div>
    </div>
  );
};

export default SettingsPage;
