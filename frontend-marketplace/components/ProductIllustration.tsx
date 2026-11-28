export default function ProductIllustration({ name }: { name: string }) {
  const n = name.toLowerCase();
  return (
    <svg
      viewBox="0 0 320 200"
      role="img"
      aria-label={`Ilustración de ${name}`}
      className="product-illustration"
    >
      <defs>
        <linearGradient id="screen" x2="1" y2="1">
          <stop stopColor="#3f8ac9" />
          <stop offset="1" stopColor="#153b65" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="176" rx="105" ry="9" fill="#c8d6e6" opacity=".6" />
      {n.includes("laptop") ? (
        <g>
          <rect x="63" y="32" width="194" height="127" rx="9" fill="#233d59" />
          <rect
            x="71"
            y="40"
            width="178"
            height="110"
            rx="3"
            fill="url(#screen)"
          />
          <path d="M71 149L183 40h66v110" fill="#6bb5e0" opacity=".25" />
          <path d="M63 159h194l24 13H39z" fill="#829bb4" />
          <path d="M39 172h242l-9 5H48z" fill="#526d87" />
          <rect x="141" y="160" width="38" height="4" rx="2" fill="#506d89" />
        </g>
      ) : n.includes("monitor") ? (
        <g>
          <rect x="48" y="25" width="224" height="140" rx="8" fill="#213d5a" />
          <rect x="56" y="33" width="208" height="119" fill="url(#screen)" />
          <path d="M57 152L191 33h73v119" fill="#75c8ed" opacity=".25" />
          <path d="M146 165h28v15h-28zM120 180h80v5h-80z" fill="#647e98" />
        </g>
      ) : n.includes("mouse") ? (
        <g transform="rotate(-18 160 100)">
          <path
            d="M160 29c-40 0-59 36-59 83 0 48 23 65 59 65s59-17 59-65c0-47-19-83-59-83z"
            fill="#304e6d"
          />
          <path d="M160 30v70h57c-2-44-20-70-57-70z" fill="#436784" />
          <path d="M160 30v55" stroke="#182f47" strokeWidth="3" />
          <rect x="153" y="47" width="14" height="29" rx="7" fill="#88c9eb" />
          <path
            d="M117 130c9 18 24 25 44 25"
            stroke="#52799b"
            strokeWidth="3"
            fill="none"
          />
        </g>
      ) : n.includes("teclado") ? (
        <g transform="rotate(-7 160 100)">
          <rect x="33" y="60" width="254" height="100" rx="10" fill="#28435f" />
          {Array.from({ length: 4 }, (_, row) =>
            Array.from({ length: 12 }, (_, col) => (
              <rect
                key={`${row}-${col}`}
                x={43 + col * 20}
                y={70 + row * 18}
                width="16"
                height="13"
                rx="2"
                fill={col === 0 || col === 11 ? "#76b5d7" : "#e4edf5"}
              />
            )),
          )}
          <rect x="104" y="142" width="98" height="10" rx="2" fill="#89c6e4" />
        </g>
      ) : n.includes("audífono") ? (
        <g>
          <path
            d="M98 115V87a62 62 0 01124 0v28"
            stroke="#315271"
            strokeWidth="16"
            fill="none"
          />
          <path
            d="M104 87a56 56 0 01112 0"
            stroke="#6b9abb"
            strokeWidth="7"
            fill="none"
          />
          <rect x="83" y="95" width="39" height="64" rx="16" fill="#2e4e6c" />
          <rect x="198" y="95" width="39" height="64" rx="16" fill="#2e4e6c" />
          <rect x="105" y="100" width="16" height="53" rx="8" fill="#75b8dc" />
          <rect x="198" y="100" width="16" height="53" rx="8" fill="#75b8dc" />
        </g>
      ) : (
        <g>
          <rect
            x="100"
            y="45"
            width="120"
            height="120"
            rx="20"
            fill="#294f73"
          />
          <text
            x="160"
            y="123"
            textAnchor="middle"
            fill="white"
            fontSize="65"
            fontWeight="bold"
          >
            m.
          </text>
        </g>
      )}
    </svg>
  );
}
