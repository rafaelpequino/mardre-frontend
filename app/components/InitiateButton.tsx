"use client";

import Link from "next/link";

export default function InitiateButton() {
  return (
    <Link
      href="/login"
      className="px-12 py-3 rounded font-bold text-base tracking-widest uppercase transition-all duration-200"
      style={{
        backgroundColor: "var(--color-primary-yellow)",
        color: "var(--color-primary-black)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--color-yellow-bright)";
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 20px rgba(245,180,0,0.4)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--color-primary-yellow)";
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
      }}
    >
      Iniciar
    </Link>
  );
}



