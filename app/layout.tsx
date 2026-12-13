import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vastu Fashion | Men's Wear",
  description: "Vastu Fashion Men's Wear - Online Shopping"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
