import React from "react";

/* ================= PHONE ICON ================= */
export const PhoneIcon = () => (
  <svg viewBox="0 0 64 64" width="100%" height="100%" className="contact-icon-svg">
    <defs>
      <linearGradient id="phoneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ef4444" />
        <stop offset="100%" stopColor="#f97316" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="16" fill="url(#phoneGrad)" />
    <path
      d="M20 26Q20 20 26 16Q32 12 38 16Q44 20 44 26"
      fill="none"
      stroke="white"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <circle cx="20" cy="24" r="2.5" fill="white" />
    <circle cx="44" cy="24" r="2.5" fill="white" />
  </svg>
);

/* ================= EMAIL ICON ================= */
export const EmailIcon = () => (
  <svg viewBox="0 0 64 64" width="100%" height="100%" className="contact-icon-svg">
    <defs>
      <linearGradient id="emailGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8b5cf6" />
        <stop offset="100%" stopColor="#ec4899" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="16" fill="url(#emailGrad)" />
    <rect x="14" y="20" width="36" height="24" rx="2" fill="none" stroke="white" strokeWidth="2" />
    <path d="M14 20L32 32L50 20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ================= LOCATION ICON ================= */
export const LocationIcon = () => (
  <svg viewBox="0 0 64 64" width="100%" height="100%" className="contact-icon-svg">
    <defs>
      <linearGradient id="locationGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#10b981" />
        <stop offset="100%" stopColor="#06b6d4" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="16" fill="url(#locationGrad)" />
    <path
      d="M32 16C24.3 16 18 22.3 18 30C18 38 32 50 32 50C32 50 46 38 46 30C46 22.3 39.7 16 32 16Z"
      fill="none"
      stroke="white"
      strokeWidth="2"
    />
    <circle cx="32" cy="30" r="4" fill="white" />
  </svg>
);

/* ================= CLOCK ICON ================= */
export const ClockIcon = () => (
  <svg viewBox="0 0 64 64" width="100%" height="100%" className="contact-icon-svg">
    <defs>
      <linearGradient id="clockGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#f97316" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="16" fill="url(#clockGrad)" />
    <circle cx="32" cy="32" r="12" fill="none" stroke="white" strokeWidth="2" />
    <circle cx="32" cy="32" r="2" fill="white" />
    <path d="M32 32L32 22" stroke="white" strokeWidth="2" strokeLinecap="round" />
    <path d="M32 32L40 32" stroke="white" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/* ================= CALL NOW ICON (CTA SECTION) ================= */
export const CallNowIcon = () => (
  <svg viewBox="0 0 64 64" width="100%" height="100%" className="call-now-icon-svg">
    <defs>
      <linearGradient id="callNowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff4d4d" />
        <stop offset="100%" stopColor="#ff7a18" />
      </linearGradient>
      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <rect width="64" height="64" rx="16" fill="url(#callNowGrad)" filter="url(#glow)" />
    <path
      d="M20 26Q20 20 26 16Q32 12 38 16Q44 20 44 26"
      fill="none"
      stroke="white"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <circle cx="20" cy="24" r="2.5" fill="white" />
    <circle cx="44" cy="24" r="2.5" fill="white" />
    <path
      d="M48 28Q51 32 48 36"
      stroke="white"
      strokeWidth="1.5"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M50 24Q55 32 50 40"
      stroke="white"
      strokeWidth="1.5"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

/* ================= DROPDOWN CHEVRON ICON ================= */
export const DropdownChevronIcon = () => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" className="dropdown-chevron-svg">
    <defs>
      <linearGradient id="chevronGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#ea580c" />
      </linearGradient>
    </defs>
    <path
      d="M6 9L12 15L18 9"
      stroke="url(#chevronGrad)"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default {
  PhoneIcon,
  EmailIcon,
  LocationIcon,
  ClockIcon,
  CallNowIcon,
  DropdownChevronIcon,
};
