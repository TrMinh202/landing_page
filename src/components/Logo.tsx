// Logo quả quýt: thân cam, cuống và lá xanh lime.
export default function Logo() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <radialGradient id="tangerine" cx="38%" cy="38%" r="70%">
          <stop offset="0" stopColor="#ffb347" />
          <stop offset=".6" stopColor="#ff8c1a" />
          <stop offset="1" stopColor="#e8650c" />
        </radialGradient>
      </defs>
      <circle cx="16" cy="18.5" r="11.5" fill="url(#tangerine)" />
      <ellipse cx="11.8" cy="14.2" rx="3" ry="1.8" fill="#fff" opacity=".45" transform="rotate(-35 11.8 14.2)" />
      <circle cx="20.5" cy="22" r=".7" fill="#c75408" opacity=".5" />
      <circle cx="18" cy="25" r=".7" fill="#c75408" opacity=".5" />
      <circle cx="22.8" cy="18.6" r=".7" fill="#c75408" opacity=".5" />
      <path d="M16 7.6V4.8" stroke="#7a9e3a" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16.4 6.2C17.6 2.8 21 1.4 24.6 2.2 23.6 5.6 20.2 7.4 16.4 6.2Z" fill="#c6ec7e" />
      <path d="M17.6 5.6C19.4 4.6 21 3.9 23 3.3" stroke="#7a9e3a" strokeWidth=".8" strokeLinecap="round" fill="none" />
    </svg>
  );
}
