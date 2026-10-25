import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Admin — Dashboard",
  description: "Admin dashboard",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" className={sans.variable}>
      <body>
        <div className="admin-shell">
          <aside className="admin-sidebar">{/* nav */}</aside>
          <main className="admin-main">{children}</main>
        </div>
      </body>
    </html>
  );
}