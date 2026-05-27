"use client";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#0d0d0d",
        borderTop: "1px solid #262626",
        padding: "48px 24px 32px",
      }}
    >
      <div style={{ maxWidth: "1240px", margin: "0 auto" }}>
        {/* Top row: logo + copyright + links */}
        <div
          className="flex flex-col md:flex-row gap-8 md:gap-16 mb-8"
          style={{ borderBottom: "1px solid #262626", paddingBottom: "32px" }}
        >
          {/* Logo + copyright */}
          <div className="flex flex-col gap-3" style={{ minWidth: "200px" }}>
            <Image
              src="/assets/logos-light.png"
              alt="strk20"
              width={120}
              height={29}
              style={{ objectFit: "contain", objectPosition: "left center" }}
            />
            <p
              style={{
                fontFamily: '"PP Neue Montreal Book", sans-serif',
                fontSize: "13px",
                color: "#616161",
              }}
            >
              StarkWare Industries Ltd.
            </p>
            <p
              style={{
                fontFamily: '"PP Neue Montreal Book", sans-serif',
                fontSize: "13px",
                color: "#616161",
              }}
            >
              Copyright 2026
            </p>
            <p
              style={{
                fontFamily: '"PP Neue Montreal Book", sans-serif',
                fontSize: "13px",
                color: "#616161",
              }}
            >
              All Rights Reserved
            </p>
          </div>

          {/* Legal section */}
          <div>
            <p
              style={{
                fontFamily: '"PP Neue Montreal Bold", sans-serif',
                fontSize: "13px",
                fontWeight: 700,
                color: "#fafafa",
                marginBottom: "12px",
                letterSpacing: "-0.01em",
              }}
            >
              Legal
            </p>
            <a
              href="./terms-and-conditions"
              style={{
                fontFamily: '"PP Neue Montreal Book", sans-serif',
                fontSize: "13px",
                color: "#888",
                textDecoration: "none",
                display: "block",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fafafa")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
            >
              Terms and Conditions
            </a>
          </div>

          {/* Contact section */}
          <div>
            <p
              style={{
                fontFamily: '"PP Neue Montreal Bold", sans-serif',
                fontSize: "13px",
                fontWeight: 700,
                color: "#fafafa",
                marginBottom: "12px",
                letterSpacing: "-0.01em",
              }}
            >
              Contact
            </p>
            <div className="flex flex-col gap-2">
              {[
                { label: "STARKNET.IO", href: "https://www.starknet.io" },
                { label: "X.com", href: "https://x.com/Starknet" },
                { label: "Telegram", href: "https://t.me/starknet_ecosystem" },
                { label: "Github", href: "https://github.com/keep-starknet-strange/awesome-starknet" },
                { label: "Discord", href: "https://discord.com/invite/starknet-community" },
                { label: "Youtube", href: "https://www.youtube.com/channel/UCnDWguR8mE2oDBsjhQkgbvg" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  style={{
                    fontFamily: '"PP Neue Montreal Book", sans-serif',
                    fontSize: "13px",
                    color: "#888",
                    textDecoration: "none",
                    display: "block",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#fafafa")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p
          style={{
            fontFamily: '"PP Neue Montreal Book", sans-serif',
            fontSize: "11px",
            lineHeight: "1.6",
            color: "#616161",
            maxWidth: "900px",
          }}
        >
          This content is for informational purposes only and should not be
          construed as investment, legal, or financial advice. It does not
          constitute an offer to sell or solicitation to buy and is not an
          endorsement of any product. Participation involves risk. Users should
          do their own research and/or consult with qualified professional
          advisors before making any decisions. Participation will involve
          screening at points of entry and exit and complete privacy cannot be
          guaranteed since certain activity may be visible through a viewing key
          (where required for regulatory purposes).
        </p>
      </div>
    </footer>
  );
}
