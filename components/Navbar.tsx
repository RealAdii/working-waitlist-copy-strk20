"use client";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12"
      style={{
        height: "60px",
        backgroundColor: "#0d0d0d",
        borderBottom: "1px solid #262626",
      }}
    >
      {/* Logo */}
      <div className="flex items-center">
        <Image
          src="/assets/logos-light.png"
          alt="strk20"
          width={148}
          height={36}
          style={{ objectFit: "contain", objectPosition: "left center" }}
          priority
        />
      </div>

      {/* Right: See How It Works button */}
      <div>
        <a
          href="https://eprint.iacr.org/2026/474"
          target="_blank"
          rel="noopener"
          className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition-opacity hover:opacity-80"
          style={{
            backgroundColor: "#c53400",
            color: "#fafafa",
            borderRadius: "6px",
            fontFamily: '"GT America Mono Trial Rg", monospace',
            fontSize: "14px",
            lineHeight: "1.4",
            letterSpacing: "0.01em",
          }}
        >
          See How It Works
        </a>
      </div>
    </nav>
  );
}
