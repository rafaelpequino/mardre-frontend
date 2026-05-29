"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Início", href: "/" },
  { label: "Sobre Nós", href: "/sobre" },
  { label: "Projeto", href: "/projeto" },
  { label: "Login", href: "/login" },
];

export default function HamburgerNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Abrir menu"
        className="flex flex-col justify-center gap-1.5 p-2 cursor-pointer"
      >
        <span
          className="block w-6 h-0.5 rounded"
          style={{ backgroundColor: "#ffffff" }}
        />
        <span
          className="block w-6 h-0.5 rounded"
          style={{ backgroundColor: "#ffffff" }}
        />
        <span
          className="block w-6 h-0.5 rounded"
          style={{ backgroundColor: "#ffffff" }}
        />
      </button>

      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.55)",
          zIndex: 40,
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100%",
          width: "280px",
          zIndex: 50,
          backgroundColor: "var(--color-primary-black)",
          borderLeft: "3px solid var(--color-primary-yellow)",
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s ease",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-4px 0 24px rgba(0,0,0,0.5)",
        }}
      >
        {/* Drawer Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid #2a2a2a" }}
        >
          <span
            className="font-black text-sm tracking-widest uppercase"
            style={{ color: "var(--color-primary-yellow)" }}
          >
            Menu
          </span>
          <button
            onClick={() => setOpen(false)}
            aria-label="Fechar menu"
            className="cursor-pointer text-xl leading-none font-light"
            style={{ color: "#aaaaaa" }}
          >
            ✕
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col py-4 flex-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-6 py-4 font-semibold text-sm tracking-wider uppercase transition-colors"
                style={{
                  color: active ? "var(--color-primary-yellow)" : "#cccccc",
                  borderRight: active
                    ? "4px solid var(--color-primary-yellow)"
                    : "4px solid transparent",
                  backgroundColor: active
                    ? "rgba(245,180,0,0.07)"
                    : "transparent",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Drawer Footer */}
        <div
          className="px-6 py-5 text-xs"
          style={{ color: "#444444", borderTop: "1px solid #2a2a2a" }}
        >
          © 2025 Mardré Solutions
        </div>
      </div>
    </>
  );
}
