"use client";

import { Problem } from "@/data/problems";

const difficultyColor = {
  Easy: "text-green-400",
  Medium: "text-yellow-400",
  Hard: "text-red-400",
};

interface ProblemSelectorProps {
  problems: Problem[];
  selectedId: number;
  onSelect: (id: number) => void;
}

export default function ProblemSelector({
  problems,
  selectedId,
  onSelect,
}: ProblemSelectorProps) {
  return (
    <select
      value={selectedId}
      onChange={(e) => onSelect(Number(e.target.value))}
      className="bg-[#2d2d2d] text-gray-200 text-sm rounded-lg px-3 py-1.5 outline-none focus:ring-1 focus:ring-blue-500 border border-gray-600"
    >
      {problems.map((p) => (
        <option key={p.id} value={p.id}>
          {p.id}. {p.title} ({p.difficulty})
        </option>
      ))}
    </select>
  );
}
