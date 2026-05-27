import Image from "next/image";
import { StarAccent, StarAccentSmall } from "./StarAccent";

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: "#0d0d0d", paddingTop: "60px" }}
    >
      {/* Hero content */}
      <div
        className="relative flex flex-col items-center justify-center text-center"
        style={{ minHeight: "560px", padding: "80px 24px 60px" }}
      >
        {/* Orange radial gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,67,0,0.28) 0%, rgba(255,67,0,0) 70%)",
          }}
        />

        {/* Corner accents */}
        <div className="absolute top-8 left-8"><StarAccentSmall size={17} /></div>
        <div className="absolute top-8 right-8"><StarAccentSmall size={17} /></div>
        <div className="absolute bottom-8 left-8"><StarAccentSmall size={17} /></div>
        <div className="absolute bottom-8 right-8"><StarAccent size={17} /></div>

        {/* Coming Soon label */}
        <p
          className="relative mb-6"
          style={{
            fontFamily: '"PP Neue Montreal Medium", sans-serif',
            fontSize: "16px",
            fontWeight: 500,
            letterSpacing: "0.2em",
            lineHeight: "1em",
            textTransform: "uppercase",
            color: "#c53400",
          }}
        >
          Coming Soon
        </p>

        {/* Main headline */}
        <h2
          className="relative"
          style={{
            fontFamily: '"Unison Pro Bold", sans-serif',
            fontSize: "clamp(28px, 5vw, 48px)",
            fontWeight: 700,
            lineHeight: "1.1em",
            letterSpacing: "-0.02em",
            color: "#fafafa",
            maxWidth: "800px",
            margin: "0 auto 20px",
          }}
        >
          strk20: Privacy for all tokens.
        </h2>

        {/* Subtitle */}
        <p
          className="relative"
          style={{
            fontFamily: '"PP Neue Montreal Regular", sans-serif',
            fontSize: "clamp(15px, 1.5vw, 18px)",
            fontWeight: 400,
            lineHeight: "1.5",
            color: "rgba(250,250,250,0.65)",
            maxWidth: "480px",
            margin: "0 auto",
          }}
        >
          Make any ERC20 token private on Starknet
        </p>
      </div>

      {/* Logo marquee strips */}
      <div
        className="relative w-full overflow-hidden"
        style={{ borderTop: "1px solid #262626" }}
      >
        {/* Strip 1 - scroll left */}
        <div
          className="overflow-hidden mask-fade-x"
          style={{ borderBottom: "1px solid #262626" }}
        >
          <div className="animate-marquee" style={{ display: "flex", width: "max-content" }}>
            {[0, 1, 2, 3].map((i) => (
              <Image
                key={i}
                src="/assets/logos-light.png"
                alt=""
                width={2174}
                height={529}
                style={{ height: "52px", width: "auto", display: "block", flexShrink: 0 }}
              />
            ))}
          </div>
        </div>

        {/* Strip 2 - scroll right */}
        <div className="overflow-hidden mask-fade-x">
          <div className="animate-marquee-reverse" style={{ display: "flex", width: "max-content" }}>
            {[0, 1, 2, 3].map((i) => (
              <Image
                key={i}
                src="/assets/logos-dark.png"
                alt=""
                width={2174}
                height={529}
                style={{ height: "52px", width: "auto", display: "block", flexShrink: 0 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
