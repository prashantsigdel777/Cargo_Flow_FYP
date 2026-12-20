function Logo() {
  return (
    <div className="brand-logo">
      <svg width="48" height="48" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#176950" />

        <path d="M11 19H37V40H11ZM40 26H47L55 35V40H40Z" fill="white" />

        <path d="M43 29H47L51 35H43Z" fill="#8ed5b3" />

        <circle cx="20" cy="43" r="6" fill="#8ed5b3" />
        <circle cx="46" cy="43" r="6" fill="#8ed5b3" />

        <path
          d="M5 25H17M5 32H14"
          stroke="#8ed5b3"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="brand-text">
        <span className="brand-name">
          Cargo<span>Flow</span>
        </span>
        <small>Connecting Nepal's Freight</small>
      </div>
    </div>
  );
}

export default Logo;
