import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mock Technical Interview",
  description: "Practice coding interviews with an AI interviewer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="bg-[#1e1e1e] text-gray-200 antialiased">
        {children}
      </body>
    </html>
  );
}
