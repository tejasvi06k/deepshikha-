import type { SVGProps } from "react";
import type { IconName } from "@/content/types";

type P = SVGProps<SVGSVGElement>;

function Base({ children, ...p }: P) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...p}
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (p: P) => (
  <Base {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Base>
);
export const Check = (p: P) => (
  <Base {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Base>
);
export const MenuIcon = (p: P) => (
  <Base {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Base>
);
export const CloseIcon = (p: P) => (
  <Base {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Base>
);
export const PhoneIcon = (p: P) => (
  <Base {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
  </Base>
);
export const MailIcon = (p: P) => (
  <Base {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </Base>
);
export const PinIcon = (p: P) => (
  <Base {...p}>
    <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </Base>
);
export const AccessIcon = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="4.5" r="1.8" />
    <path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M9 20l3-5.5 3 5.5" />
  </Base>
);
export const HeartIcon = (p: P) => (
  <Base {...p}>
    <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.4A4 4 0 0119 10c0 5.6-7 10-7 10z" />
  </Base>
);
export const BookIcon = (p: P) => (
  <Base {...p}>
    <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5v13" />
  </Base>
);
export const SensoryIcon = (p: P) => (
  <Base {...p}>
    <path d="M3 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
  </Base>
);
export const SpeechIcon = (p: P) => (
  <Base {...p}>
    <path d="M4 5h16a1 1 0 011 1v9a1 1 0 01-1 1h-8l-5 4v-4H4a1 1 0 01-1-1V6a1 1 0 011-1z" />
    <path d="M8 10.5h.01M12 10.5h.01M16 10.5h.01" strokeWidth="2.4" />
  </Base>
);
export const ShapesIcon = (p: P) => (
  <Base {...p}>
    <circle cx="7" cy="7" r="3.5" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" />
    <path d="M4 20.5l4.5-7.5L13 20.5z" />
    <circle cx="17.5" cy="17" r="3" />
  </Base>
);
export const MegaphoneIcon = (p: P) => (
  <Base {...p}>
    <path d="M4 10v4h3l7 4V6L7 10H4z" />
    <path d="M17 9a4 4 0 010 6M19.5 6.5a8 8 0 010 11" />
  </Base>
);
export const OneToOneIcon = (p: P) => (
  <Base {...p}>
    <circle cx="8" cy="8" r="3" />
    <circle cx="16.5" cy="10.5" r="2.2" />
    <path d="M3 20a5 5 0 0110 0M14 20a3.5 3.5 0 017 0" />
  </Base>
);
export const LampIcon = (p: P) => (
  <Base {...p}>
    <path d="M12 3c2.2 2.6 3 4.2 3 5.6a3 3 0 01-6 0C9 7.2 9.800 5.600 12 3z" />
    <path d="M4 14h16c0 3.600-3.600 6-8 6s-8-2.400-8-6z" />
  </Base>
);

export const MedalIcon = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="14.5" r="5.5" />
    <path d="M8.500 9.500L6 3h4l2 4 2-4h4l-2.500 6.500M12 12v5" />
  </Base>
);
export const ToolsIcon = (p: P) => (
  <Base {...p}>
    <path d="M14.500 6.500a4 4 0 005 5L21 13l-8 8-3-3 8-8zM3 21l5-5M9 3l3 3-6 6-3-3z" />
  </Base>
);
export const CapIcon = (p: P) => (
  <Base {...p}>
    <path d="M2 9l10-5 10 5-10 5zM6 11.500V16c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.500" />
  </Base>
);
export const UsersIcon = (p: P) => (
  <Base {...p}>
    <circle cx="9" cy="8" r="3.200" />
    <circle cx="17" cy="9" r="2.500" />
    <path d="M3 20a6 6 0 0112 0M15 15.500a4.500 4.500 0 016 4" />
  </Base>
);
export const WhatsAppIcon = (p: P) => (
  <Base {...p}>
    <path d="M4 20l1.300-4.200A8 8 0 1112 20a8 8 0 01-3.800-1z" />
    <path d="M9 9c0 3 3 6 6 6l1-1.500-2-1-1 .8c-1-.5-1.800-1.300-2.300-2.300l.8-1-1-2z" />
  </Base>
);
export const ShareIcon = (p: P) => (
  <Base {...p}>
    <circle cx="18" cy="5" r="2.500" />
    <circle cx="6" cy="12" r="2.500" />
    <circle cx="18" cy="19" r="2.500" />
    <path d="M8.200 10.800l7.600-4.600M8.200 13.200l7.600 4.600" />
  </Base>
);
export const CopyIcon = (p: P) => (
  <Base {...p}>
    <rect x="8" y="8" width="12" height="12" rx="2" />
    <path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2" />
  </Base>
);
export const PrinterIcon = (p: P) => (
  <Base {...p}>
    <path d="M7 9V3h10v6M7 17H5a2 2 0 01-2-2v-4a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2h-2" />
    <rect x="7" y="14" width="10" height="7" rx="1" />
  </Base>
);
export const FacebookIcon = (p: P) => (
  <Base {...p}>
    <path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
  </Base>
);
export const InstagramIcon = (p: P) => (
  <Base {...p}>
    <rect x="3.500" y="3.500" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17 7h.01" strokeWidth="2.400" />
  </Base>
);

export const iconMap: Record<IconName, (p: P) => React.JSX.Element> = {
  book: BookIcon,
  sensory: SensoryIcon,
  speech: SpeechIcon,
  shapes: ShapesIcon,
  megaphone: MegaphoneIcon,
  oneToOne: OneToOneIcon,
  heart: HeartIcon,
  medal: MedalIcon,
  tools: ToolsIcon,
  cap: CapIcon,
  users: UsersIcon,
  lamp: LampIcon,
};
