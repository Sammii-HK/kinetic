import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kinetic",
  description:
    "Interactive motion playground — spring physics, gestures, layout animations, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className="dark">
      <body
        className="antialiased bg-[#0a0a0a] text-[#ededed]"
      >
        {children}
      </body>
    </html>
  );
}
