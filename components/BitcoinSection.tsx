import Image from "next/image";
import { StarAccent, StarAccentSmall } from "./StarAccent";

function CardMarquee() {
  const cards = [
    { src: "/assets/bitcoin-card-1.jpg", alt: "" },
    { src: "/assets/bitcoin-card-2.jpg", alt: "" },
  ];
  const items = [...cards, ...cards, ...cards, ...cards];

  return (
    <div className="overflow-hidden mask-fade-x" style={{ width: "100%" }}>
      <div
        className="animate-marquee-slow"
        style={{ display: "flex", gap: "16px", width: "max-content" }}
      >
        {items.map((card, i) => (
          <div
            key={i}
            style={{
              flexShrink: 0,
              width: "400px",
              height: "400px",
              borderRadius: "50%",
              overflow: "hidden",
              border: "1px solid #262626",
            }}
          >
            <Image
              src={card.src}
              alt={card.alt}
              width={400}
              height={400}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BitcoinSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundColor: "#0d0d0d",
        borderTop: "1px solid #262626",
        borderBottom: "1px solid #262626",
        padding: "80px 24px 0",
      }}
    >
      {/* Corner accents */}
      <div className="absolute top-5 left-5"><StarAccentSmall size={17} /></div>
      <div className="absolute top-5 right-5"><StarAccentSmall size={17} /></div>

      {/* Text content */}
      <div
        className="relative text-center"
        style={{ maxWidth: "720px", margin: "0 auto 60px" }}
      >
        {/* Now Live label */}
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
          Now Live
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
          Welcome to Bitcoin&apos;s final chapter: Privacy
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
          Backed 1:1 by BTC on the Bitcoin network. Redeemable at any time.
          No centralization. No footprint. Stake for yield.
        </p>

        {/* CTA Button */}
        <a
          href="https://airtable.com/appqaf7x2kqEZfKKW/pagyhTtHCxd52rWBZ/form"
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
          Get Early Access
        </a>
      </div>

      {/* Card marquee — extends to bottom edge */}
      <div style={{ width: "100%", overflow: "hidden" }}>
        <CardMarquee />
      </div>
    </section>
  );
}
