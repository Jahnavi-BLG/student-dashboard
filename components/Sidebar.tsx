"use client";

import {
  LayoutDashboard,
  BookOpen,
  TrendingUp,
  Settings
} from "lucide-react";

export default function Sidebar() {
  return (
    <nav className="bg-zinc-900 border-r border-zinc-800 p-4 flex flex-col gap-4">
      <div className="font-bold text-xl mb-6">
        LearnHub
      </div>

      <button className="flex items-center gap-2 text-zinc-100">
        <LayoutDashboard size={18} />
        Dashboard
      </button>

      <button className="flex items-center gap-2 text-zinc-400">
        <BookOpen size={18} />
        Courses
      </button>

      <button className="flex items-center gap-2 text-zinc-400">
        <TrendingUp size={18} />
        Progress
      </button>

      <button className="flex items-center gap-2 text-zinc-400">
        <Settings size={18} />
        Settings
      </button>
    </nav>
  );
}