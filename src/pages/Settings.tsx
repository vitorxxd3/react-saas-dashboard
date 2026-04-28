import { useState } from "react";

export default function Settings() {
  const [name, setName] = useState("Vitor");
  const [email, setEmail] = useState("vitor@email.com");
  const [darkMode, setDarkMode] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    alert("Settings saved 🚀");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <form
        onSubmit={handleSave}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow max-w-lg"
      >
        <div className="mb-4">
          <label className="block mb-1">Name</label>
          <input
            className="w-full p-2 border rounded-lg dark:bg-gray-700"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">Email</label>
          <input
            className="w-full p-2 border rounded-lg dark:bg-gray-700"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Toggle */}
        <div className="mb-6 flex items-center justify-between">
          <span>Dark Mode</span>
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className={`w-12 h-6 flex items-center rounded-full p-1 ${
              darkMode ? "bg-indigo-600" : "bg-gray-400"
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full transform ${
                darkMode ? "translate-x-6" : ""
              }`}
            />
          </button>
        </div>

        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">
          Save Changes
        </button>
      </form>
    </div>
  );
}