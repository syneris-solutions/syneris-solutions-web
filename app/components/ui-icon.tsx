import type { ReactNode, SVGProps } from "react";

const paths = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  "chevron-left": <path d="m15 18-6-6 6-6" />,
  "chevron-right": <path d="m9 18 6-6-6-6" />,
  check: <path d="m5 12 4 4L19 6" />,
  building: (
    <>
      <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
      <path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01M15 12v.01M15 15v.01M15 18v.01" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-5 5" />
    </>
  ),
  code: (
    <>
      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6m6-16-4 20" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  people: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  sparkle: (
    <>
      <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z" />
      <path d="m19 14 1.3 2.7L23 18l-2.7 1.3L19 22l-1.3-2.7L15 18l2.7-1.3L19 14Z" />
    </>
  ),
  wallet: (
    <>
      <path d="M20 8V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15v11H5a3 3 0 0 1-3-3V6" />
      <path d="M20 12h-4a2 2 0 0 0 0 4h4v-4Z" />
      <path d="M16 14h.01" />
    </>
  ),
  phone: (
    <>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 3a2 2 0 0 1-.5 2.1L8 10.1a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c1 .3 2 .6 3 .7a2 2 0 0 1 1.6 1.9Z" />
    </>
  ),
  linkedin: (
    <path
      fill="currentColor"
      stroke="none"
      d="M6.5 9.2h2.8v8.3H6.5zM7.9 5.5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM11 9.2h2.7v1.1c.6-.9 1.5-1.4 2.7-1.4 2.2 0 3.4 1.5 3.4 4.1v4.5h-2.9v-4c0-1.2-.4-1.8-1.4-1.8s-1.6.7-1.6 1.9v3.9H11z"
    />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  "pin-fill": (
    <path
      fill="currentColor"
      fillRule="evenodd"
      stroke="none"
      d="M12 2.5a8.5 8.5 0 0 0-8.5 8.5c0 5.4 8.5 11 8.5 11s8.5-5.6 8.5-11A8.5 8.5 0 0 0 12 2.5Zm0 11.5a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"
    />
  ),
  whatsapp: (
    <>
      <path
        fill="currentColor"
        fillRule="evenodd"
        stroke="none"
        d="M12 2.25a9.5 9.5 0 0 0-8.2 14.3L2.5 22l5.6-1.5A9.5 9.5 0 1 0 12 2.25Zm0 2.2a7.3 7.3 0 0 1 0 14.6 7.2 7.2 0 0 1-3.7-1l-.5-.3-3.1.8.8-3-.3-.5A7.3 7.3 0 0 1 12 4.45Z"
      />
      <path
        fill="currentColor"
        stroke="none"
        d="M8.5 7.5c.3-.4.8-.5 1.1-.2l1.1 1.7c.2.3.2.6-.1.9l-.7.6c.5.9 1.2 1.6 2.1 2.1l.6-.7c.3-.3.6-.3.9-.1l1.7 1.1c.3.2.3.7-.1 1.1l-.5.5c-.6.5-1.4.7-2.1.5-1.2-.3-2.5-1.2-3.6-2.3s-2-2.4-2.3-3.6c-.2-.7 0-1.5.5-2.1z"
      />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </>
  ),
  "moon-stars": (
    <>
      <path
        d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"
      />
      <path
        fill="currentColor"
        stroke="none"
        d="m19 3.5.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z"
      />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;

export default function Icon({
  name,
  size = 22,
  ...props
}: SVGProps<SVGSVGElement> & { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
