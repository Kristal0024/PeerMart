import React from "react";

const AuraBackground = ({ children, variant = "smoke" }) => {

  const isConcrete = variant === "concrete";

  return (
    <div
      className={`relative overflow-hidden ${
        isConcrete ? "bg-[#faf8f2]" : "bg-[#100e0b]"
      }`}
    >

      {/* =========================
          SMOKE
      ========================= */}
      {!isConcrete && (
        <>
          {/* Layer 1 */}
          <div
            aria-hidden="true"
            className="
              absolute inset-0
              bg-[linear-gradient(145deg,#050505_0%,#18181b_42%,#27272a_68%,#3f3f46_100%)]
              pointer-events-none
              transform-[translateZ(0)]
              will-change-transform
            "
          />

          {/* Layer 2 */}
          <div
            aria-hidden="true"
            className="
              absolute inset-0
              bg-[radial-gradient(ellipse_58%_50%_at_48%_44%,rgba(228,228,231,0.12)_0%,transparent_68%)]
              mix-blend-screen
              blur-[130px]
              md:blur-[187px]
              pointer-events-none
              transform-[translateZ(0)]
              will-change-transform
            "
          />
        </>
      )}

      {/* =========================
          CONCRETE GRAIN
      ========================= */}
      {isConcrete && (
        <>
          {/* Layer 1 */}
          <div
            aria-hidden="true"
            className="
              absolute inset-0
              bg-[linear-gradient(150deg,#e4e4e7_0%,#d4d4d8_40%,#a1a1aa_70%,#71717a_100%)]
              pointer-events-none
              transform-[translateZ(0)]
              will-change-transform
            "
          />

          {/* Layer 2 */}
          <div
            aria-hidden="true"
            className="
              absolute inset-0
              bg-[radial-gradient(circle_at_50%_40%,rgba(113,113,122,0.2)_0%,transparent_55%)]
              mix-blend-multiply
              blur-[75px]
              md:blur-[108px]
              pointer-events-none
              transform-[translateZ(0)]
              will-change-transform
            "
          />
        </>
      )}

      {/* =========================
          GRAIN
      ========================= */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0
          mix-blend-overlay
          opacity-[0.85]
          pointer-events-none
        "
      >
        <svg
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id={`grain-${variant}`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.7"
              numOctaves="4"
              stitchTiles="stitch"
            />

            <feColorMatrix
              type="matrix"
              values="
                0.181 0.608 0.061 0 0.075
                0.181 0.608 0.061 0 0.075
                0.181 0.608 0.061 0 0.075
                0     0     0     1 0
              "
            />
          </filter>

          <rect
            width="100%"
            height="100%"
            filter={`url(#grain-${variant})`}
          />
        </svg>
      </div>

      {/* =========================
          CONTENT
      ========================= */}
      <div className="relative z-10">
        {children}
      </div>

    </div>
  );
};

export default AuraBackground;