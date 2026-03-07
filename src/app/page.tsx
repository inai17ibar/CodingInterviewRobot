"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import ProblemPanel from "@/components/ProblemPanel";
import ChatPanel, { ChatMessage } from "@/components/ChatPanel";
import ProblemSelector from "@/components/ProblemSelector";
import { problems } from "@/data/problems";

const CodeEditor = dynamic(() => import("@/components/CodeEditor"), {
  ssr: false,
  loading: () => (
    <div className="h-full flex items-center justify-center text-gray-500">
      Loading editor...
    </div>
  ),
});

const interviewerResponses = [
  "なるほど、そのアプローチは良いですね。計算量はどのくらいになりますか？",
  "その解法の空間計算量について教えてください。",
  "エッジケースとしてどんなものが考えられますか？",
  "別のアプローチは思いつきますか？例えばハッシュマップを使うとどうなりますか？",
  "良い考えですね。では、コードに落としてみてください。",
  "このコードにバグがないか、テストケースで確認してみましょう。",
  "その部分をもう少し詳しく説明してもらえますか？",
  "最適化できるポイントはありますか？",
  "再帰を使う場合、スタックオーバーフローのリスクはどう対処しますか？",
  "素晴らしい！次の問題に進みましょうか？",
];

function getInterviewerResponse(userMessage: string, problemTitle: string): string {
  if (
    userMessage.includes("わからない") ||
    userMessage.includes("ヒント") ||
    userMessage.includes("hint")
  ) {
    return `ヒントです：この「${problemTitle}」の問題では、まずブルートフォースで考えてみましょう。その後、データ構造を工夫して効率化できないか検討してみてください。`;
  }
  if (
    userMessage.includes("計算量") ||
    userMessage.includes("complexity") ||
    userMessage.includes("O(")
  ) {
    return "計算量の分析はとても重要です。時間計算量と空間計算量の両方を考えてみてください。最適解ではどちらもどのくらいになりますか？";
  }
  if (
    userMessage.includes("できました") ||
    userMessage.includes("完成") ||
    userMessage.includes("done")
  ) {
    return "お疲れ様です！コードを確認しますね。エッジケースのテストも忘れずに行いましょう。別の問題にチャレンジしますか？";
  }
  return interviewerResponses[
    Math.floor(Math.random() * interviewerResponses.length)
  ];
}

export default function Home() {
  const [selectedProblemId, setSelectedProblemId] = useState(1);
  const [codeMap, setCodeMap] = useState<Record<number, string>>(() => {
    const map: Record<number, string> = {};
    problems.forEach((p) => {
      map[p.id] = p.starterCode;
    });
    return map;
  });
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "interviewer",
      content:
        "こんにちは！模擬技術面接へようこそ。\n\n左の問題を読んで、まずはアプローチを説明してください。考えがまとまったらコードを書いてみましょう。\n\n質問やヒントが必要な場合は、いつでも聞いてくださいね。",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const currentProblem = problems.find((p) => p.id === selectedProblemId)!;

  const handleCodeChange = useCallback(
    (value: string) => {
      setCodeMap((prev) => ({ ...prev, [selectedProblemId]: value }));
    },
    [selectedProblemId]
  );

  const handleSendMessage = useCallback(
    (message: string) => {
      setMessages((prev) => [...prev, { role: "user", content: message }]);
      setIsLoading(true);

      setTimeout(() => {
        const response = getInterviewerResponse(message, currentProblem.title);
        setMessages((prev) => [
          ...prev,
          { role: "interviewer", content: response },
        ]);
        setIsLoading(false);
      }, 800 + Math.random() * 1200);
    },
    [currentProblem.title]
  );

  const handleProblemChange = useCallback((id: number) => {
    setSelectedProblemId(id);
    setMessages((prev) => [
      ...prev,
      {
        role: "interviewer",
        content: `問題を切り替えました。「${problems.find((p) => p.id === id)!.title}」に取り組みましょう。まずはアプローチを考えてみてください。`,
      },
    ]);
  }, []);

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-2 bg-[#252526] border-b border-gray-700">
        <div className="flex items-center gap-3">
          <h1 className="text-base font-bold tracking-tight">
            Mock Interview
          </h1>
          <ProblemSelector
            problems={problems}
            selectedId={selectedProblemId}
            onSelect={handleProblemChange}
          />
        </div>
        <div className="text-xs text-gray-500">
          {problems.length} problems available
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left + Center: Problem & Editor */}
        <div className="flex-[2] flex flex-col min-w-0 border-r border-gray-700">
          {/* Top: Problem */}
          <div className="flex-1 overflow-hidden border-b border-gray-700">
            <ProblemPanel problem={currentProblem} />
          </div>
          {/* Bottom: Editor */}
          <div className="flex-1 overflow-hidden">
            <CodeEditor
              code={codeMap[selectedProblemId]}
              onChange={handleCodeChange}
            />
          </div>
        </div>

        {/* Right: Chat */}
        <div className="w-[380px] min-w-[300px] flex-shrink-0">
          <ChatPanel
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}
