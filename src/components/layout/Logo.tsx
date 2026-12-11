import Link from "next/link";
import { siteConfig } from "@/config/site";

export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" fill="#0e1322" stroke="url(#logo-g)" strokeWidth="1.5" />
      <path d="M9 22 L16 9 L23 22" fill="none" stroke="url(#logo-g)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="9" r="2.2" fill="#a78bfa" />
      <circle cx="9" cy="22" r="2.2" fill="#60a5fa" />
      <circle cx="23" cy="22" r="2.2" fill="#22d3ee" />
      <path d="M11.5 18 H20.5" stroke="url(#logo-g)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 rounded-lg" aria-label={`${siteConfig.name} home`}>
      <LogoMark />
      <span className="font-display text-[0.95rem] font-semibold text-mist-100">
        AI Engineering <span className="text-gradient">Academy</span>
      </span>
    </Link>
  );
}
