import { StarAccent, StarAccentSmall } from "./StarAccent";

export default function TechnicalPaper() {
  return (
    <section
      id="whitepaper-section"
      className="relative"
      style={{
        backgroundColor: "#0d0d0d",
        borderTop: "1px solid #262626",
        borderBottom: "1px solid #262626",
        padding: "80px 24px",
        overflow: "hidden",
      }}
    >
      {/* Orange radial gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 80% at 50% 50%, rgba(255,67,0,0.18) 0%, rgba(255,67,0,0) 70%)",
        }}
      />

      {/* Corner accents */}
      <div className="absolute top-5 left-5"><StarAccentSmall size={17} /></div>
      <div className="absolute top-5 right-5"><StarAccentSmall size={17} /></div>
      <div className="absolute bottom-5 left-5"><StarAccentSmall size={17} /></div>
      <div className="absolute bottom-5 right-5"><StarAccent size={17} /></div>

      <div className="relative text-center" style={{ maxWidth: "720px", margin: "0 auto" }}>
        {/* Label */}
        <p
          style={{
            fontFamily: '"PP Neue Montreal Medium", sans-serif',
            fontSize: "16px",
            fontWeight: 500,
            letterSpacing: "0.2em",
            lineHeight: "1em",
            textTransform: "uppercase",
            color: "#c53400",
            marginBottom: "24px",
          }}
        >
          TECHNICAL PAPER
        </p>

        {/* Headline */}
        <h3
          style={{
            fontFamily: '"Unison Pro Bold", sans-serif',
            fontSize: "clamp(20px, 3.5vw, 32px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: "1.1em",
            color: "#fafafa",
            marginBottom: "24px",
          }}
        >
          Private by Design.{" "}
          <br />
          Compliant by Default.
        </h3>

        {/* Description */}
        <p
          style={{
            fontFamily: '"PP Neue Montreal Regular", sans-serif',
            fontSize: "16px",
            lineHeight: "1.65",
            color: "rgba(250,250,250,0.65)",
            marginBottom: "40px",
          }}
        >
          Most blockchains make every transaction public. STRK20 changes that by
          bringing private transfers to any token on Starknet, backed by
          zero-knowledge proofs and a built-in compliance-ready framework.
        </p>

        {/* CTA Button */}
        <a
          href="https://eprint.iacr.org/2026/474"
          target="_blank"
          rel="noopener"
          className="inline-flex items-center justify-center transition-opacity hover:opacity-80"
          style={{
            backgroundColor: "#c53400",
            color: "#fafafa",
            fontFamily: '"GT America Mono Trial Rg", monospace',
            fontSize: "14px",
            letterSpacing: "0.01em",
            padding: "12px 28px",
            borderRadius: "8px",
            textDecoration: "none",
          }}
        >
          See How It Works
        </a>
      </div>
    </section>
  );
}
