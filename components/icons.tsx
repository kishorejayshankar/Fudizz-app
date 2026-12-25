type IconProps = { size?: number };

function Svg({
  size = 22,
  children,
  filled = false,
}: IconProps & { children: React.ReactNode; filled?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const HomeIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M5.5 10v9h13v-9" />
    <path d="M9.5 19v-5h5v5" />
  </Svg>
);

export const SearchIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.8-3.8" />
  </Svg>
);

export const PlusIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v8M8 12h8" />
  </Svg>
);

export const UsersIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.8 20c.8-3.2 3.2-5 6.2-5s5.4 1.8 6.2 5" />
    <path d="M16 5.2a3.5 3.5 0 0 1 0 6.1M17.5 15.3c2 .6 3.3 2.1 3.8 4.7" />
  </Svg>
);

export const UserIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4.5 20.5c1.2-3.7 4-5.5 7.5-5.5s6.3 1.8 7.5 5.5" />
  </Svg>
);

export const HeartIcon = ({ size = 20, filled = false }: IconProps & { filled?: boolean }) => (
  <Svg size={size} filled={filled}>
    <path d="M12 20.5C6 16.5 3 13.3 3 9.6 3 7 5 5 7.4 5c1.8 0 3.4 1 4.6 2.6C13.2 6 14.8 5 16.6 5 19 5 21 7 21 9.6c0 3.7-3 6.9-9 10.9Z" />
  </Svg>
);

export const BookmarkIcon = ({ size = 20, filled = false }: IconProps & { filled?: boolean }) => (
  <Svg size={size} filled={filled}>
    <path d="M6.5 3.5h11V21L12 16.8 6.5 21Z" />
  </Svg>
);

export const ChatIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M21 11.8c0 4-3.8 7.2-8.5 7.2-1 0-2-.2-2.9-.5L4 20l1.6-3.2C4.4 15.4 3.5 13.7 3.5 11.8 3.5 7.8 7.3 4.5 12 4.5s9 3.3 9 7.3Z" />
  </Svg>
);

export const FlameIcon = ({ size = 22 }: IconProps) => (
  <Svg size={size} filled>
    <path d="M12 2.5c1 3.2-1.8 4.9-3.1 6.7C7.7 10.8 7 12.4 7 14.2A5 5 0 0 0 17 14c0-1.6-.7-3-1.7-4.4-.4 1-1.1 1.8-2.1 2.2.7-3-.2-6.6-1.2-9.3Z" />
  </Svg>
);

export const PinIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.8" />
  </Svg>
);

export const FlagIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 21V4" />
    <path d="M5 4.5c3-1.8 5.5 1.4 9 .2v5.6c-3.5 1.2-6-2-9-.2" />
  </Svg>
);

export const CheckIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m4.5 12.5 5 5 10-11" />
  </Svg>
);
