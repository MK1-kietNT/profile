import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Developer Portfolio | Full-stack Web Developer",
  description:
    "Personal portfolio showcasing full-stack web development projects, skills, and experience. Built with Next.js and Tailwind CSS.",
  keywords: [
    "developer",
    "portfolio",
    "web developer",
    "full-stack",
    "react",
    "next.js",
    "typescript",
  ],
  authors: [{ name: "Developer" }],
  openGraph: {
    title: "Developer Portfolio",
    description:
      "Personal portfolio showcasing full-stack web development projects and skills.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-slate-950 text-slate-200 antialiased bg-grid bg-noise">
        {children}
      </body>
    </html>
  );
}
