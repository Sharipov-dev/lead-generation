/** Inline icons from the onboarding design. All decorative (aria-hidden). */

interface IconProps {
  size?: number;
  className?: string;
}

function Svg({ size = 16, className, strokeWidth = 2, children }: IconProps & { strokeWidth?: number; children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export const ArrowRightIcon = (p: IconProps) => <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>;
export const ArrowLeftIcon = (p: IconProps) => <Svg {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></Svg>;
export const CloseIcon = (p: IconProps) => <Svg strokeWidth={2.2} {...p}><path d="M6 6l12 12M18 6L6 18" /></Svg>;
export const CheckIcon = (p: IconProps) => <Svg strokeWidth={3.4} {...p}><path d="M6 12.5l4 4 8-9" /></Svg>;
export const SparkIcon = (p: IconProps) => <Svg strokeWidth={2.8} {...p}><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" /></Svg>;
export const ChevronUpIcon = (p: IconProps) => <Svg {...p}><path d="M6 15l6-6 6 6" /></Svg>;
export const SearchIcon = (p: IconProps) => <Svg {...p}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></Svg>;
export const PinIcon = (p: IconProps) => (
  <Svg {...p}><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></Svg>
);
export const AlertIcon = (p: IconProps) => <Svg strokeWidth={1.9} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5v.01" /></Svg>;
export const InfoIcon = (p: IconProps) => <Svg strokeWidth={1.9} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5.5M12 7.5v.01" /></Svg>;
export const MailIcon = (p: IconProps) => <Svg strokeWidth={1.9} {...p}><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3.5 7l8.5 6 8.5-6" /></Svg>;
export const PhoneIcon = (p: IconProps) => (
  <Svg strokeWidth={1.9} {...p}><path d="M6.5 3.5h3l1.5 4.5-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4.5 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" /></Svg>
);
export const ChatIcon = (p: IconProps) => <Svg strokeWidth={1.9} {...p}><path d="M4 5.5h16v10H9l-5 4z" /></Svg>;
export const UploadIcon = (p: IconProps) => (
  <Svg strokeWidth={1.9} {...p}><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5" /><path d="M4.5 14.5v4a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-4" /></Svg>
);
export const FileIcon = (p: IconProps) => (
  <Svg strokeWidth={1.9} {...p}><path d="M14 3.5H7a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z" /><path d="M14 3.5V8h4.5" /></Svg>
);

export function Dot({ pulse = false }: { pulse?: boolean }) {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true" className={pulse ? 'animate-pulse' : undefined}>
      <circle cx="4" cy="4" r="3.5" fill="#9A6BA3" />
    </svg>
  );
}
