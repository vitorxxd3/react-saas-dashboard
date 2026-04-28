import { useEffect, useState } from "react";

export default function Header() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <div className="bg-white dark:bg-gray-800 text-black dark:text-white px-6 py-4 shadow flex justify-between items-center">
      <h1 className="text-xl font-bold">Dashboard</h1>

      <div className="flex items-center gap-4">
        {/* Search */}
        <input
          type="text"
          placeholder="Search..."
          className="border dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg px-3 py-1"
        />
        <div className="bg-purple-500 text-white p-10">
  Agora vai funcionar
</div>

        {/* Toggle Dark Mode */}
        <button
          onClick={() => setDark(!dark)}
          className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 hover:opacity-80 transition"
        >
          {dark ? "🌙 Dark" : "☀️ Light"}
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 bg-gray-300 rounded-full" />
      </div>
    </div>
  );
}