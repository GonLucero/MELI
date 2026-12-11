import React from "react";
export default function ProductArt({ kind = 0 }) {
  const device = kind % 8;
  return (
    <svg viewBox="0 0 300 240" aria-hidden="true" className="device-art">
      <ellipse cx="150" cy="212" rx="88" ry="12" fill="#27392e" opacity=".12" />
      {device === 0 ? (
        <>
          <rect x="52" y="38" width="196" height="134" rx="9" fill="#303c38" />
          <rect x="59" y="45" width="182" height="117" rx="4" fill="#a9bec3" />
          <path d="M59 162L150 45h91v117" fill="#dce7df" opacity=".65" />
          <path d="M52 172h196l28 25H24z" fill="#9eaaa4" />
          <rect x="123" y="179" width="54" height="6" rx="2" fill="#ced6cd" />
          <path d="M24 197h252l-9 7H33z" fill="#67786e" />
        </>
      ) : device === 1 || device === 7 ? (
        <>
          <path
            d="M76 135V103c0-100 148-100 148 0v32"
            stroke="#3a443d"
            strokeWidth="23"
            fill="none"
          />
          <path
            d="M76 103c0-88 148-88 148 0"
            stroke="#879488"
            strokeWidth="8"
            fill="none"
          />
          <rect x="58" y="113" width="46" height="83" rx="21" fill="#39443e" />
          <rect x="196" y="113" width="46" height="83" rx="21" fill="#39443e" />
          <rect x="72" y="123" width="26" height="62" rx="13" fill="#657668" />
          <rect x="202" y="123" width="26" height="62" rx="13" fill="#657668" />
        </>
      ) : device === 2 ? (
        <>
          <rect x="99" y="22" width="103" height="190" rx="18" fill="#35433d" />
          <rect x="105" y="28" width="91" height="177" rx="13" fill="#a5bdb0" />
          <path d="M106 190L195 44v147z" fill="#dae7c9" />
          <rect x="132" y="33" width="37" height="8" rx="4" fill="#35433d" />
          <circle cx="150" cy="194" r="3" fill="#35433d" />
        </>
      ) : device === 3 ? (
        <>
          <rect x="35" y="35" width="230" height="145" rx="8" fill="#34413b" />
          <rect x="42" y="42" width="216" height="128" fill="#b5c5be" />
          <path d="M42 170L210 42h48v128" fill="#dfd9b1" />
          <path d="M142 180h16v26h36v8h-88v-8h36" fill="#68796e" />
        </>
      ) : device === 4 ? (
        <>
          <rect x="97" y="32" width="106" height="178" rx="23" fill="#34413a" />
          {[80, 159].map((y) => (
            <g key={y}>
              <circle cx="150" cy={y} r="32" fill="#637769" />
              <circle cx="150" cy={y} r="20" fill="#2d3b32" />
              <circle cx="150" cy={y} r="8" fill="#839485" />
            </g>
          ))}
          <circle cx="150" cy="119" r="4" fill="#d8d5b2" />
        </>
      ) : device === 5 ? (
        <>
          <rect x="28" y="85" width="244" height="113" rx="10" fill="#49564c" />
          {Array.from({ length: 4 }, (_, y) =>
            Array.from({ length: 12 }, (_, x) => (
              <rect
                key={`${x}-${y}`}
                x={36 + x * 19}
                y={94 + y * 23}
                width="15"
                height="17"
                rx="3"
                fill={x % 4 === 0 ? "#b6bfa4" : "#849386"}
              />
            )),
          )}
          <rect x="104" y="164" width="90" height="17" rx="3" fill="#c8ccaf" />
        </>
      ) : (
        <>
          <rect x="44" y="65" width="212" height="131" rx="17" fill="#38473e" />
          <path d="M100 65l15-23h65l18 23" fill="#6d7e6e" />
          <circle cx="150" cy="129" r="52" fill="#819286" />
          <circle cx="150" cy="129" r="40" fill="#283c32" />
          <circle cx="150" cy="129" r="27" fill="#536e61" />
          <circle cx="139" cy="117" r="10" fill="#b6cabc" opacity=".7" />
          <rect x="210" y="80" width="25" height="13" rx="3" fill="#e2dfc4" />
        </>
      )}
    </svg>
  );
}
