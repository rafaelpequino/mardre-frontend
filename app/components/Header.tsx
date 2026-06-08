"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import HamburgerNav from "./HamburgerNav";

const SYSTEM_PATHS = ["/sistema", "/materia-prima", "/processamento"];

export default function Header() {
  const pathname = usePathname();
  const isSystem = SYSTEM_PATHS.some((p) => pathname.startsWith(p));

  return (
    <header
      className="w-full py-3 px-6 flex items-center justify-between sticky top-0 z-30"
      style={{
        backgroundColor: "var(--color-primary-black)",
        borderBottom: isSystem
          ? "3px solid var(--color-primary-yellow)"
          : "3px solid var(--color-primary-yellow)",
      }}
    >
      <Link href={isSystem ? "/sistema" : "/"} className="flex items-center gap-3">
        <Image
          src="/img/logo-nova.jpeg"
          alt="Mardré Solutions"
          width={52}
          height={52}
          priority
          style={{ objectFit: "contain", borderRadius: "6px" }}
        />
        <div className="flex flex-col leading-tight">
          <span className="font-black text-lg tracking-wide" style={{ color: "#ffffff" }}>
            MARDRÉ{" "}
            <span
              style={{
                color: isSystem
                  ? "var(--color-primary-yellow)"
                  : "var(--color-primary-yellow)",
              }}
            >
              SOLUTIONS
            </span>
          </span>
          {isSystem && (
            <span className="text-xs font-medium tracking-widest uppercase" style={{ color: "var(--color-primary-yellow)", opacity: 0.8 }}>
              Sistema
            </span>
          )}
        </div>
      </Link>

      <HamburgerNav />
    </header>
  );
}



