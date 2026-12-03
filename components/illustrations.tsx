/**
 * Soft, abstract illustrations (inline SVG, no photos of children).
 * Colours use the site tokens via CSS variables.
 */

export function LampIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="An oil lamp with a glowing flame">
      <circle className="flame-glow" cx="60" cy="42" r="30" fill="#fff" opacity="0.55" />
      <g stroke="var(--forest)" strokeWidth="2.5" strokeLinecap="round" opacity="0.55">
        <path d="M28 38l-8-4M92 38l8-4M34 20l-6-7M86 20l6-7M60 9V2" />
      </g>
      <g className="flame">
        <path
          d="M60 17c10 12 15 20 15 28a15 15 0 01-30 0c0-8 5-16 15-28z"
          fill="#fff8e2"
          stroke="var(--forest)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M60 33c5 6 8 10 8 14a8 8 0 01-16 0c0-4 3-8 8-14z" fill="var(--lime)" />
      </g>
      <path
        d="M16 64h88c0 22-19 36-44 36S16 86 16 64z"
        fill="var(--forest)"
        stroke="var(--forest)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M26 70h68" stroke="var(--lime)" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <path d="M42 108h36" stroke="var(--forest)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function BookIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="An open book with simple shapes">
      <path
        d="M14 34c16-5 34-4 46 5v58c-12-9-30-10-46-5z"
        fill="#fff"
        stroke="var(--forest)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M106 34c-16-5-34-4-46 5v58c12-9 30-10 46-5z"
        fill="#fff"
        stroke="var(--forest)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <g stroke="var(--forest)" strokeWidth="3" strokeLinecap="round" opacity="0.35">
        <path d="M24 70l26 4M24 80l26 4M24 90l20 3" />
        <path d="M70 74l26-4M70 84l26-4" />
      </g>
      <circle cx="35" cy="52" r="7" fill="var(--lime)" stroke="var(--forest)" strokeWidth="3" />
      <rect x="76" y="45" width="16" height="16" rx="3" fill="var(--lime)" stroke="var(--forest)" strokeWidth="3" />
    </svg>
  );
}

export function HandsIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Two cupped hands holding a heart">
      <path
        d="M60 62s-15-8.500-15-19a8.500 8.500 0 0115-5.500A8.500 8.500 0 0175 43c0 10.500-15 19-15 19z"
        fill="var(--lime)"
        stroke="var(--forest)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M10 66c4 24 24 42 50 42V88c-15 0-27-8-32-22z"
        fill="#fff"
        stroke="var(--forest)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M110 66c-4 24-24 42-50 42V88c15 0 27-8 32-22z"
        fill="#fff"
        stroke="var(--forest)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ShapesIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="A circle, square and triangle">
      <circle cx="34" cy="38" r="20" fill="var(--lime)" stroke="var(--forest)" strokeWidth="3" />
      <rect x="62" y="20" width="38" height="38" rx="8" fill="#fff" stroke="var(--forest)" strokeWidth="3" />
      <path
        d="M22 100l24-40 24 40z"
        fill="var(--cream)"
        stroke="var(--forest)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M76 88c6-8 10-8 16 0s10 8 16 0" fill="none" stroke="var(--forest)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
