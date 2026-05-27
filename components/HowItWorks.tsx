import Image from "next/image";
import { StarAccent, StarAccentSmall, StrkBtcIcon } from "./StarAccent";

function WalletMockup() {
  return (
    <div
      style={{
        backgroundColor: "#141414",
        border: "1px solid #262626",
        borderRadius: "12px",
        overflow: "hidden",
        width: "100%",
        maxWidth: "320px",
      }}
    >
      {/* Menu bar */}
      <div style={{ padding: "12px 16px", borderBottom: "1px solid #262626" }}>
        <span style={{ fontFamily: '"GT America Mono Trial Rg", monospace', fontSize: "14px", color: "rgba(255,254,254,0.6)" }}>
          ☰
        </span>
      </div>

      {/* Total section */}
      <div style={{ padding: "14px 16px", borderBottom: "1px solid #262626" }}>
        <p style={{ fontFamily: '"PP Neue Montreal Book", sans-serif', fontSize: "11px", letterSpacing: "-0.01em", color: "rgba(255,254,254,0.6)", marginBottom: "4px" }}>
          Total
        </p>
        <p style={{ fontFamily: '"PP Neue Montreal Book", sans-serif', fontSize: "14px", color: "rgba(255,254,254,0.6)", marginBottom: "8px" }}>
          ≈ $117,300
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <StrkBtcIcon size={32} />
          <span style={{ fontFamily: '"GT America Mono Trial Rg", monospace', fontSize: "22px", letterSpacing: "-0.04em", color: "#fff", lineHeight: 1 }}>
            1.70 strkBTC
          </span>
        </div>
      </div>

      {/* Balance section */}
      <div style={{ padding: "14px 16px" }}>
        <p style={{ fontFamily: '"PP Neue Montreal Book", sans-serif', fontSize: "11px", letterSpacing: "-0.01em", color: "rgba(255,254,254,0.6)", marginBottom: "10px" }}>
          Balance
        </p>
        <div style={{ border: "1px solid #262626", borderRadius: "8px", overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 12px", borderBottom: "1px solid #262626" }}>
            <span style={{ fontFamily: '"GT America Mono Trial Rg", monospace', fontSize: "11px", color: "#c53400", textTransform: "uppercase" }}>
              [Shielded]
            </span>
            <span style={{ fontFamily: '"GT America Mono Trial Rg", monospace', fontSize: "13px", letterSpacing: "-0.04em", color: "#fff" }}>
              1.20 strkBTC
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 12px" }}>
            <span style={{ fontFamily: '"GT America Mono Trial Rg", monospace', fontSize: "11px", color: "rgba(255,254,254,0.5)", textTransform: "uppercase" }}>
              Unshielded
            </span>
            <span style={{ fontFamily: '"GT America Mono Trial Rg", monospace', fontSize: "13px", letterSpacing: "-0.04em", color: "#fff" }}>
              0.50 strkBTC
            </span>
          </div>
        </div>
        <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
          <button style={{ flex: 1, padding: "8px", backgroundColor: "#1a1a1a", border: "1px solid #262626", borderRadius: "6px", color: "rgba(255,254,254,0.6)", fontFamily: '"PP Neue Montreal Book", sans-serif', fontSize: "12px", cursor: "default" }}>
            [ Bridge ]
          </button>
          <button style={{ flex: 1, padding: "8px", backgroundColor: "#1a1a1a", border: "1px solid #262626", borderRadius: "6px", color: "rgba(255,254,254,0.6)", fontFamily: '"PP Neue Montreal Book", sans-serif', fontSize: "12px", cursor: "default" }}>
            UnShield
          </button>
        </div>
      </div>
    </div>
  );
}

interface SectionRowProps {
  number: string;
  title: string;
  description: string;
  visual: React.ReactNode;
  note?: string;
  isLast?: boolean;
}

function SectionRow({ number, title, description, visual, note, isLast }: SectionRowProps) {
  return (
    <div
      className="section-row"
      style={{
        padding: "48px 0",
        borderBottom: isLast ? "none" : "1px solid #262626",
      }}
    >
      {/* Left: text */}
      <div>
        <div style={{ display: "flex", alignItems: "baseline", gap: "20px", marginBottom: "16px" }}>
          <h4
            style={{
              fontFamily: '"Unison Pro Bold", sans-serif',
              fontSize: "14px",
              fontWeight: 700,
              color: "#888",
              margin: 0,
              flexShrink: 0,
            }}
          >
            {number}
          </h4>
          <h4
            style={{
              fontFamily: '"Unison Pro Bold", sans-serif',
              fontSize: "clamp(16px, 2vw, 20px)",
              fontWeight: 700,
              color: "#fafafa",
              margin: 0,
            }}
          >
            {title}
          </h4>
        </div>
        <div style={{ width: "32px", height: "2px", backgroundColor: "#262626", marginBottom: "16px" }} />
        <p
          style={{
            fontFamily: '"PP Neue Montreal Regular", sans-serif',
            fontSize: "16px",
            lineHeight: "1.6",
            color: "rgba(250,250,250,0.65)",
            maxWidth: "520px",
            margin: 0,
          }}
        >
          {description}
        </p>
        {note && (
          <p style={{ fontFamily: '"PP Neue Montreal Regular", sans-serif', fontSize: "11px", color: "#616161", marginTop: "12px" }}>
            {note}
          </p>
        )}
      </div>

      {/* Right: visual */}
      <div style={{ flexShrink: 0, display: "flex", justifyContent: "center" }}>
        {visual}
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section
      className="relative"
      style={{
        backgroundColor: "#0d0d0d",
        borderTop: "1px solid #262626",
      }}
    >
      <div
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          padding: "0 40px",
        }}
      >
        {/* Section header */}
        <div
          style={{
            textAlign: "center",
            padding: "60px 0 40px",
            borderBottom: "1px solid #262626",
          }}
        >
          <p
            style={{
              fontFamily: '"PP Neue Montreal Medium", sans-serif',
              fontSize: "16px",
              fontWeight: 500,
              letterSpacing: "0.2em",
              lineHeight: "1em",
              textTransform: "uppercase",
              color: "#c53400",
              marginBottom: "20px",
            }}
          >
            How It Works
          </p>
          <h3
            style={{
              fontFamily: '"Unison Pro Bold", sans-serif',
              fontSize: "clamp(20px, 3.5vw, 32px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: "1.1em",
              color: "#fafafa",
              margin: 0,
            }}
          >
            deploy your token.{" "}
            <br />
            Users shield and transact privately.
          </h3>
        </div>

        {/* Section rows */}
        <div style={{ position: "relative" }}>
          {/* Corner accents on the container */}
          <div style={{ position: "absolute", top: "20px", right: "-20px" }}>
            <StarAccent size={17} />
          </div>
          <div style={{ position: "absolute", bottom: "20px", right: "-20px" }}>
            <StarAccentSmall size={17} />
          </div>

          <SectionRow
            number="01"
            title="STRK20 on Starknet"
            description="Deploy your ERC20 on Starknet with STRK20 to add privacy capabilities."
            note="*Illustrative wallet design. Final UI to be confirmed by respective wallet partners."
            visual={<WalletMockup />}
          />
          <SectionRow
            number="02"
            title="Move Privately"
            description="Your users can transfer to anyone. Balances, transactions, recipients and activity, all private."
            visual={
              <div style={{ width: "320px", height: "320px", borderRadius: "12px", overflow: "hidden", border: "1px solid #262626", flexShrink: 0 }}>
                <Image
                  src="/assets/bitcoin-card-2.jpg"
                  alt="Private transfers"
                  width={400}
                  height={400}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            }
          />
          <SectionRow
            number="03"
            title="Compliance where needed"
            description="Disclose to trusted regulators, auditors, accountants with viewer keys."
            isLast
            visual={
              <div style={{ width: "320px", height: "320px", borderRadius: "12px", overflow: "hidden", border: "1px solid #262626", flexShrink: 0 }}>
                <Image
                  src="/assets/bitcoin-card-1.jpg"
                  alt="Compliance keys"
                  width={400}
                  height={400}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
}
