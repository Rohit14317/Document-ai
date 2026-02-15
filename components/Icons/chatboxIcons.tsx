import { LucideProps, User } from "lucide-react";

export const chatbotIcons = {
  user: User,

  logo: ({ size = 24, className, ...props }: LucideProps) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 256 256"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Document */}
      <rect x="40" y="28" width="120" height="160" rx="14" fill="url(#docGradient)" />
      <path d="M160 28L188 56H160V28Z" fill="url(#foldGradient)" />

      {/* Document lines */}
      <rect x="64" y="80" width="72" height="8" rx="4" fill="#93C5FD" />
      <rect x="64" y="100" width="72" height="8" rx="4" fill="#93C5FD" />
      <rect x="64" y="120" width="56" height="8" rx="4" fill="#93C5FD" />

      {/* AI Chip */}
      <rect x="128" y="112" width="72" height="72" rx="14" fill="url(#chipGradient)" />
      <text
        x="164"
        y="156"
        textAnchor="middle"
        fontSize="26"
        fontWeight="700"
        fill="white"
        fontFamily="Inter, system-ui, sans-serif"
      >
        AI
      </text>

      {/* Chip pins */}
      <g stroke="#60A5FA" strokeWidth="4" strokeLinecap="round">
        <line x1="164" y1="104" x2="164" y2="88" />
        <line x1="164" y1="200" x2="164" y2="216" />
        <line x1="104" y1="148" x2="88" y2="148" />
        <line x1="216" y1="148" x2="232" y2="148" />
      </g>

      {/* Gradients */}
      <defs>
        <linearGradient id="docGradient" x1="40" y1="28" x2="160" y2="188">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>

        <linearGradient id="foldGradient" x1="160" y1="28" x2="188" y2="56">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>

        <linearGradient id="chipGradient" x1="128" y1="112" x2="200" y2="184">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
    </svg>
  ),
};
