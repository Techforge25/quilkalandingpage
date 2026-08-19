import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quilka Stories — Create Magical Storybooks",
  description: "Turn your ideas into personalized children's storybooks with beautiful AI-generated stories and illustrations.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
