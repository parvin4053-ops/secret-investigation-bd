import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SECRET INVESTIGATION BD",
  description: "Bangladesh Public Safety & Community Alert Network",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600&family=Noto+Serif+Bengali:wght@600&display=swap" />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
