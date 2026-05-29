import Image from "next/image";
import Link from "next/link";
import HamburgerNav from "./HamburgerNav";

export default function Header() {
  return (
    <header
      className="w-full py-3 px-6 flex items-center justify-between sticky top-0 z-30"
      style={{
        backgroundColor: "var(--color-primary-black)",
        borderBottom: "3px solid var(--color-primary-yellow)",
      }}
    >
      <Link href="/" className="flex items-center gap-3">
        <Image
          src="/img/logo-nova.jpeg"
          alt="Mardré Solutions"
          width={52}
          height={52}
          priority
          style={{ objectFit: "contain", borderRadius: "6px" }}
        />
        <span className="font-black text-lg tracking-wide" style={{ color: "#ffffff" }}>
          MARDRÉ{" "}
          <span style={{ color: "var(--color-primary-yellow)" }}>SOLUTIONS</span>
        </span>
      </Link>

      <HamburgerNav />
    </header>
  );
}

