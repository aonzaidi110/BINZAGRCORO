'use client';

interface LogoProps {
  className?: string;
}

export default function Logo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 280 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Binzagr CO-RO"
    >
      {/* BINZAGR text */}
      <text
        x="0"
        y="30"
        fill="#F7941D"
        fontFamily="Arial Black, Arial, sans-serif"
        fontWeight="900"
        fontSize="28"
        letterSpacing="-0.5"
      >
        BINZAGR
      </text>

      {/* C text */}
      <text
        x="152"
        y="30"
        fill="#F7941D"
        fontFamily="Arial Black, Arial, sans-serif"
        fontWeight="900"
        fontSize="28"
      >
        C
      </text>

      {/* Orange fruit (replacing O) */}
      <g transform="translate(170, 5)">
        {/* Leaves */}
        <path
          d="M15 2C15 2 18 -1 22 1C20 3 17 3 15 2Z"
          fill="#2D8B3D"
        />
        <path
          d="M18 3C18 3 22 2 25 5C22 6 19 5 18 3Z"
          fill="#4CAF50"
        />
        <path
          d="M16 4C16 4 15 1 17 0"
          stroke="#2D8B3D"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Orange circle */}
        <circle cx="15" cy="20" r="14" fill="#F7941D" />

        {/* Orange spiral/swirl */}
        <path
          d="M15 10C20 10 24 14 24 20C24 23 22 26 19 27C16 28 12 27 10 24C8 21 9 17 12 15C14 13 17 13 19 15C20 16 21 18 20 20C19 22 17 23 15 22C14 21 14 19 15 18"
          stroke="#FDB815"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* RO text */}
      <text
        x="203"
        y="30"
        fill="#F7941D"
        fontFamily="Arial Black, Arial, sans-serif"
        fontWeight="900"
        fontSize="28"
      >
        RO
      </text>
    </svg>
  );
}
