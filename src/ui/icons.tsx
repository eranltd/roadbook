import type { SVGProps } from "react";

/**
 * Icons: Lucide (ISC licence) everywhere, so there is one family. The two shapes Lucide does not have (a stroller,
 * a swing) and the lock with its own moving shackle are drawn here on the same 24px grid, 2px round stroke.
 */
export {
  BadgeCheck,
  Baby,
  Bed,
  CalendarCheck,
  CalendarDays,
  Camera,
  Car,
  Check,
  ChevronDown,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ListOrdered,
  Sunrise,
  CircleQuestionMark,
  CloudRain,
  Ellipsis,
  Footprints,
  HandHeart,
  House,
  Info,
  Landmark,
  MapPin,
  Moon,
  Navigation,
  Search,
  X,
  Route,
  Share,
  Signpost,
  Smartphone,
  SquareParking,
  Sun,
  SunMoon,
  Toilet,
  Trees,
  TriangleAlert,
  Utensils,
  Wifi,
  WifiOff,
} from "lucide-react";

type IconProps = SVGProps<SVGSVGElement>;

function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function Stroller(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 5h2l2.2 9h9.3" />
      <path d="M8 9h12a5 5 0 0 1-5 5" />
      <path d="M13 9V4a5 5 0 0 1 5 5" />
      <circle cx="9" cy="19" r="2" />
      <circle cx="17" cy="19" r="2" />
    </Svg>
  );
}

export function Swing(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 21 7 4h10l4 17" />
      <path d="M10 4v11M14 4v11" />
      <path d="M8.5 15h7" />
    </Svg>
  );
}

/** The lock screen's lock; the shackle is its own group so it can swing open. */
export function LockMark(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="11" width="18" height="11" rx="3" />
      <path className="shackle" d="M7 11V7a5 5 0 0 1 10 0v4" />
      <path d="M12 15.5v2" />
    </Svg>
  );
}

/** A chat bubble with a handset, read as WhatsApp without copying its mark. */
export function ChatPhone(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9z" />
      <path d="M9.2 8.6c0-.3.3-.6.6-.6h.8l.8 1.9-.7.6a5 5 0 0 0 2.3 2.3l.6-.7 1.9.8v.8c0 .3-.3.6-.6.6A5.9 5.9 0 0 1 9.2 8.6z" />
    </Svg>
  );
}
