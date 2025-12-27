import "./globals.css";
import React from "react";

export const metadata = {
  title: "Sapna Trading Company – Field Staff System",
  description: "Mobile-first field staff system for generating printable reports"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
