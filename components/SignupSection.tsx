"use client";
import Image from "next/image";

export default function SignupSection() {
  return (
    <section
      style={{
        backgroundColor: "#0d0d0d",
        borderTop: "1px solid #262626",
        borderBottom: "1px solid #262626",
        padding: "0",
      }}
    >
      {/* Logo strip above form */}
      <div
        className="overflow-hidden"
        style={{ borderBottom: "1px solid #262626" }}
      >
        <div style={{ display: "flex" }}>
          <Image
            src="/assets/logos-light.png"
            alt=""
            width={2174}
            height={529}
            style={{ height: "56px", width: "auto", display: "block" }}
          />
        </div>
      </div>

      {/* Form area */}
      <div
        style={{
          padding: "64px 24px",
          maxWidth: "600px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: '"PP Neue Montreal Bold", sans-serif',
            fontSize: "clamp(22px, 3vw, 36px)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: "#fafafa",
            marginBottom: "28px",
          }}
        >
          SIGN UP for UPDATES
        </p>

        <form
          style={{
            display: "flex",
            gap: "8px",
            flexDirection: "column",
            alignItems: "stretch",
          }}
          onSubmit={(e) => e.preventDefault()}
        >
          <div
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
            }}
          >
            <input
              type="email"
              required
              name="Email"
              placeholder="Enter your email here"
              style={{
                flex: 1,
                minWidth: "200px",
                padding: "12px 16px",
                backgroundColor: "#111",
                border: "1px solid #262626",
                borderRadius: "8px",
                color: "#fafafa",
                fontFamily: '"PP Neue Montreal Book", sans-serif',
                fontSize: "15px",
                outline: "none",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "12px 24px",
                backgroundColor: "#c53400",
                color: "#fafafa",
                border: "none",
                borderRadius: "8px",
                fontFamily: '"PP Neue Montreal Book", sans-serif',
                fontSize: "15px",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Keep me Updated
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
