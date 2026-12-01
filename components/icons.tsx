export function ArrowUpRight({ className = "icon-arrow" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="13"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 14 14"
      width="13"
    >
      <path d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5" />
    </svg>
  );
}

export function ArrowRight({ className = "icon-arrow" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="13"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 14 14"
      width="13"
    >
      <path d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11" />
    </svg>
  );
}

export function ArrowDown({ className = "icon-arrow" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="13"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 14 14"
      width="13"
    >
      <path d="M7 2.5V11.5M7 11.5L3 7.5M7 11.5L11 7.5" />
    </svg>
  );
}

export function ArrowLeft({ className = "icon-arrow" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="13"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 14 14"
      width="13"
    >
      <path d="M11.5 7H2.5M2.5 7L6.5 3M2.5 7L6.5 11" />
    </svg>
  );
}

export function ArrowUp({ className = "icon-arrow" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="14"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 14 14"
      width="14"
    >
      <path d="M7 11.5V2.5M7 2.5L3 6.5M7 2.5L11 6.5" />
    </svg>
  );
}

export function CloseIcon({ className = "icon-close" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="16"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 16 16"
      width="16"
    >
      <path d="M12 4L4 12M4 4L12 12" />
    </svg>
  );
}

export function ChevronLeft({ className = "icon-chevron" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="18"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="18"
    >
      <path d="M15 18L9 12L15 6" />
    </svg>
  );
}

export function ChevronRight({ className = "icon-chevron" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="18"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="18"
    >
      <path d="M9 18L15 12L9 6" />
    </svg>
  );
}

export function ChevronDown({ className = "icon-chevron-down", width = 13, height = 13 }: { className?: string; width?: number; height?: number }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={height}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width={width}
    >
      <path d="M6 9L12 15L18 9" />
    </svg>
  );
}

export function TruckIcon({ className = "icon-feature" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="20"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
      width="20"
    >
      <path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );
}

export function SparklesIcon({ className = "icon-feature" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="20"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
      width="20"
    >
      <path d="M12 3v4m0 10v4M3 12h4m10 0h4m-3.5-6.5l-2.8 2.8m-7.4 7.4l-2.8 2.8m0-13l2.8 2.8m7.4 7.4l2.8 2.8" />
    </svg>
  );
}

export function CompassIcon({ className = "icon-feature" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="20"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
      width="20"
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}

export function CartIcon({ className = "icon-cart", width = 18, height = 18 }: { className?: string; width?: number; height?: number }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={height}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width={width}
    >
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" x2="21" y1="6" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

export function TrashIcon({ className = "icon-trash", width = 15, height = 15 }: { className?: string; width?: number; height?: number }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={height}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
      width={width}
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </svg>
  );
}

export function CheckIcon({ className = "icon-check", width = 16, height = 16 }: { className?: string; width?: number; height?: number }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={height}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.2"
      viewBox="0 0 24 24"
      width={width}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function SearchIcon({ className = "icon-search", width = 16, height = 16 }: { className?: string; width?: number; height?: number }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={height}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width={width}
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" x2="16.65" y1="21" y2="16.65" />
    </svg>
  );
}

export function GridIcon({ className = "icon-grid", width = 16, height = 16 }: { className?: string; width?: number; height?: number }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={height}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width={width}
    >
      <rect height="7" width="7" x="3" y="3" />
      <rect height="7" width="7" x="14" y="3" />
      <rect height="7" width="7" x="14" y="14" />
      <rect height="7" width="7" x="3" y="14" />
    </svg>
  );
}

export function EyeIcon({ className = "icon-eye", width = 16, height = 16 }: { className?: string; width?: number; height?: number }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={height}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width={width}
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function ZoomInIcon({ className = "icon-zoom", width = 16, height = 16 }: { className?: string; width?: number; height?: number }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={height}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width={width}
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" x2="16.65" y1="21" y2="16.65" />
      <line x1="11" x2="11" y1="8" y2="14" />
      <line x1="8" x2="14" y1="11" y2="11" />
    </svg>
  );
}

