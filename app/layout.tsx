import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Word of the Day | Expand Your Vocabulary",
  description: "Discover a new word every day with definitions, pronunciations, and examples. Expand your vocabulary with our beautiful Word of the Day application.",
  keywords: ["word of the day", "vocabulary", "dictionary", "learning", "english words"],
  authors: [{ name: "Word of the Day" }],
  openGraph: {
    title: "Word of the Day | Expand Your Vocabulary",
    description: "Discover a new word every day with definitions, pronunciations, and examples.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
