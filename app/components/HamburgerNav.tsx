"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const publicNavItems = [
  { label: "In�cio", href: "/" },
  { label: "Sobre N�s", href: "/sobre" },
  { label: "Projeto", href: "/projeto" },
  { label: "Login", href: "/login" },
];

const systemNavItems = [
  { label: "In�cio", href: "/sistema" },
  { label: "Mat�ria Prima", href: "/materia-prima" },
  { label: "Processamento", href: "/processamento" },
];

const SYSTEM_PATHS = ["/sistema", "/materia-prima", "/processamento"];

export default function HamburgerNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const isSystem = SYSTEM_PATHS.some((p) => pathname.startsWith(p));
  const accent = "var(--color-primary-yellow)";
  const accentBg = isSystem ? "rgba(245,180,0,0.08)" : "rgba(245,180,0,0.07)";
  const navItems = isSystem ? systemNavItems : publicNavItems;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleLogout = () => {
    localStorage.removeItem("mardre_auth");
    setOpen(false);
    router.push("/");
  };

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Abrir menu"
        className="flex flex-col justify-center gap-1.5 p-2 cursor-pointer"
      >
        <span className="block w-6 h-0.5 rounded" style={{ backgroundColor: "#ffffff" }} />
        <span className="block w-6 h-0.5 rounded" style={{ backgroundColor: "#ffffff" }} />
        <span className="block w-6 h-0.5 rounded" style={{ backgroundColor: "#ffffff" }} />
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
          borderLeft: `3px solid ${accent}`,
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
          style={{ borderBottom: `1px solid ${isSystem ? "#1a3a3a" : "#2a2a2a"}` }}
        >
          <div className="flex flex-col gap-0.5">
            <span
              className="font-black text-sm tracking-widest uppercase"
              style={{ color: accent }}
            >
              {isSystem ? "Sistema" : "Menu"}
            </span>
            {isSystem && (
              <span className="text-xs" style={{ color: "#888888" }}>
                Mardr� Solutions
              </span>
            )}
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Fechar menu"
            className="cursor-pointer text-xl leading-none font-light"
            style={{ color: "#aaaaaa" }}
          >
            ?
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col py-4 flex-1">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/sistema" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-6 py-4 font-semibold text-sm tracking-wider uppercase transition-colors"
                style={{
                  color: active ? "#ffffff" : "#cccccc",
                  borderRight: active ? `4px solid ${accent}` : "4px solid transparent",
                  backgroundColor: active ? accentBg : "transparent",
                  textShadow: active ? "none" : "none",
                }}
              >
                <span style={{ color: active ? accent : "#ffffff" }}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout (s� no sistema) */}
        {isSystem && (
          <div style={{ borderTop: "1px solid #1a3a3a", padding: "16px 24px" }}>
            <button
              onClick={handleLogout}
              className="w-full px-4 py-3 rounded font-semibold text-sm tracking-wider uppercase transition-all cursor-pointer"
              style={{
                border: "2px solid #ef4444",
                color: "#ef4444",
                backgroundColor: "transparent",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(239,68,68,0.1)")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              ? Sair
            </button>
          </div>
        )}

        {/* Drawer Footer */}
        <div
          className="px-6 py-4 text-xs"
          style={{ color: "#444444", borderTop: "1px solid #1e1e1e" }}
        >
          � 2025 Mardr� Solutions
        </div>
      </div>
    </>
  );
}



