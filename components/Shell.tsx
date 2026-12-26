"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";

const links = [
  ["/dashboard", "Overview"],
  ["/analytics", "Analytics"],
  ["/reports", "Reports"],
  ["/assistant", "AI assistant"],
];

export default function Shell({
  children,
}: {
  children: ReactNode;
}) {
  const path = usePathname();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  async function handleLogout() {
    try {
      const response = await fetch("/api/logout", {
        method: "POST",
        credentials: "same-origin",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      window.location.replace("/login");
    } catch {
      alert("Unable to sign out. Please try again.");
    }
  }

  return (
    <div className={dark ? "shell dark" : "shell"}>
      <aside className={open ? "sidebar open" : "sidebar"}>
        <div className="brand">◈ NexusAI</div>

        <p className="eyebrow">WORKSPACE</p>

        <nav aria-label="Workspace">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={path === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>

        <button
          className="secondary"
          onClick={handleLogout}
        >
          Sign out
        </button>
      </aside>

      <div className="content">
        <header>
          <button
            className="menu secondary"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
          >
            Menu
          </button>

          <span>Analytics workspace</span>

          <button
            className="secondary"
            onClick={() => setDark(!dark)}
          >
            {dark ? "Light mode" : "Dark mode"}
          </button>
        </header>

        <main>{children}</main>
      </div>
    </div>
  );
}