import type { Metadata } from "next";
import React from "react";
import "@/styles/index.css";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";

export const metadata: Metadata = {
  title: "Masala Grove",
  description: "Bold Spices. Warm Hospitality. Authentic Indian Flavors.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}