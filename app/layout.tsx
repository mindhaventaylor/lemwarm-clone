import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "lemwarm - Email Deliverability Platform",
  description: "Improve email deliverability, avoid spam folders, and maximize inbox placement with automated warm-up and monitoring.",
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
