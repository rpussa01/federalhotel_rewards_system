import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Federal Hotel Kalgoorlie Rewards",
  description: "Stay, earn, and enjoy rewards at Federal Hotel Kalgoorlie.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
