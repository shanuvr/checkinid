export function CheckInIdMark({ size = 28, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Dark teal-navy ID card body */}
      <rect
        x="2"
        y="6"
        width="28"
        height="22"
        rx="5.5"
        fill="#041c2c"
      />
      {/* Subtle top sheen / teal accent line */}
      <rect
        x="6"
        y="11"
        width="8"
        height="8"
        rx="2"
        fill="#0d9488"
        fillOpacity="0.35"
      />
      <circle cx="10" cy="14" r="1.8" fill="#a7f3d0" />
      <path
        d="M7.2 18.2c.6-1.2 1.6-1.8 2.8-1.8s2.2.6 2.8 1.8"
        stroke="#a7f3d0"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Card detail bars */}
      <rect x="17" y="12" width="9" height="2" rx="1" fill="#ffffff" fillOpacity="0.88" />
      <rect x="17" y="16" width="6.5" height="2" rx="1" fill="#ffffff" fillOpacity="0.48" />
      <rect x="6" y="22.5" width="13" height="1.8" rx="0.9" fill="#ffffff" fillOpacity="0.3" />
      {/* Bright green checkmark badge */}
      <circle
        cx="26.5"
        cy="23.5"
        r="7.5"
        fill="#10b981"
        stroke="#ffffff"
        strokeWidth="2"
      />
      <path
        d="M23.3 23.6l2.1 2.1 4.2-4.4"
        stroke="#ffffff"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckInIdLogo({ size = 30, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-sans text-[21px] font-bold tracking-[-0.025em] leading-none text-cid-navy ${className}`}
    >
      <CheckInIdMark size={size} />
      <span>
        Check-In<span className="text-cid-emerald">ID</span>
      </span>
    </span>
  );
}

