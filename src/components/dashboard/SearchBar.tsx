"use client";

import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="mb-8 flex justify-end">
      <div className="relative w-full max-w-md">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          placeholder="Search Bitcoin, Ethereum..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="
            w-full
            rounded-xl
            border
            border-white/10
            bg-surface/80
            py-3
            pl-11
            pr-4
            text-white
            outline-none
            backdrop-blur-xl
            transition-all
            duration-300
            placeholder:text-slate-500
            focus:border-indigo-500
            focus:ring-2
            focus:ring-indigo-500/30
          "
        />
      </div>
    </div>
  );
}