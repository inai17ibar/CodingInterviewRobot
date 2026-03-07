"use client";

import { Problem } from "@/data/problems";

const difficultyColor = {
  Easy: "text-green-500",
  Medium: "text-yellow-500",
  Hard: "text-red-500",
};

export default function ProblemPanel({ problem }: { problem: Problem }) {
  return (
    <div className="h-full overflow-y-auto p-5 bg-[#1e1e1e] text-gray-200">
      <div className="flex items-center gap-3 mb-4">
        <h1 className="text-xl font-bold">
          {problem.id}. {problem.title}
        </h1>
        <span
          className={`text-sm font-semibold ${difficultyColor[problem.difficulty]}`}
        >
          {problem.difficulty}
        </span>
      </div>

      <div className="prose prose-invert prose-sm max-w-none mb-6">
        {problem.description.split("\n").map((line, i) => (
          <p key={i} dangerouslySetInnerHTML={{ __html: formatMarkdown(line) }} />
        ))}
      </div>

      {problem.examples.map((ex, i) => (
        <div key={i} className="mb-4 bg-[#2d2d2d] rounded-lg p-4">
          <p className="text-sm font-semibold text-gray-400 mb-2">
            Example {i + 1}:
          </p>
          <div className="text-sm font-mono space-y-1">
            <p>
              <span className="text-gray-400">Input: </span>
              {ex.input}
            </p>
            <p>
              <span className="text-gray-400">Output: </span>
              {ex.output}
            </p>
            {ex.explanation && (
              <p>
                <span className="text-gray-400">Explanation: </span>
                {ex.explanation}
              </p>
            )}
          </div>
        </div>
      ))}

      <div className="mt-6">
        <h3 className="text-sm font-semibold text-gray-400 mb-2">
          Constraints:
        </h3>
        <ul className="list-disc list-inside text-sm space-y-1 text-gray-300">
          {problem.constraints.map((c, i) => (
            <li key={i} className="font-mono">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function formatMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/`(.*?)`/g, '<code class="bg-gray-700 px-1 rounded text-sm">$1</code>');
}
