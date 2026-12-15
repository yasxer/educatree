type P = { size?: number };
const base = (size = 28) => ({
  width: size, height: size, viewBox: '0 0 32 32', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true,
});

export const Icon = {
  school: ({ size }: P) => (
    <svg {...base(size)}><path d="M4 13 16 6l12 7" /><path d="M7 12v13h18V12" /><path d="M13 25v-7h6v7" /><path d="M10 16h1M21 16h1" /></svg>
  ),
  pin: ({ size }: P) => (
    <svg {...base(size)}><path d="M16 28s9-8.2 9-15a9 9 0 1 0-18 0c0 6.8 9 15 9 15Z" /><circle cx="16" cy="13" r="3.2" /></svg>
  ),
  cert: ({ size }: P) => (
    <svg {...base(size)}><rect x="5" y="5" width="22" height="16" rx="2" /><path d="M10 11h12M10 15h7" /><circle cx="22" cy="23" r="3.5" /><path d="m20 26-1 4 3-1.5 3 1.5-1-4" /></svg>
  ),
  teach: ({ size }: P) => (
    <svg {...base(size)}><rect x="11" y="4" width="17" height="12" rx="1.5" /><circle cx="7" cy="12" r="3" /><path d="M2 27v-3a5 5 0 0 1 10 0v3" /><path d="m10 17 6-4" /></svg>
  ),
  tree: ({ size }: P) => (
    <svg {...base(size)}><path d="M16 28V16" /><path d="M16 20l-4-3M16 18l4-3" /><path d="M9 17a5 5 0 0 1 1-9.6A6.5 6.5 0 0 1 22 7a5 5 0 0 1 1 10Z" /><path d="M10 28h12" /></svg>
  ),
  doc: ({ size }: P) => (
    <svg {...base(size)}><path d="M8 4h11l6 6v18H8Z" /><path d="M19 4v6h6" /><path d="m12 19 3 3 6-6" /></svg>
  ),
  phone: ({ size }: P) => (
    <svg {...base(size)}><path d="M7 5h5l2 6-3 2a15 15 0 0 0 8 8l2-3 6 2v5a2 2 0 0 1-2 2A21 21 0 0 1 5 7a2 2 0 0 1 2-2Z" /></svg>
  ),
  arrow: ({ size }: P) => (
    <svg {...base(size)}><path d="M6 16h20M18 8l8 8-8 8" /></svg>
  ),
  insta: ({ size }: P) => (
    <svg {...base(size)}><rect x="5" y="5" width="22" height="22" rx="6" /><circle cx="16" cy="16" r="5" /><circle cx="22.5" cy="9.5" r=".6" fill="currentColor" /></svg>
  ),
  coffee: ({ size }: P) => (
    <svg {...base(size)}><path d="M6 13h16v6a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7Z" /><path d="M22 15h2a3 3 0 0 1 0 6h-2.5" /><path d="M11 4c-1 1.5 1 2.5 0 4M16 4c-1 1.5 1 2.5 0 4" /></svg>
  ),
  check: ({ size }: P) => (
    <svg {...base(size)}><path d="m7 16 6 6 12-12" /></svg>
  ),
  star: ({ size }: P) => (
    <svg {...base(size)} fill="currentColor" stroke="none"><path d="m16 3 3.9 8.2 8.6 1-6.4 6 1.7 8.8L16 22.7 8.2 27l1.7-8.8-6.4-6 8.6-1Z" /></svg>
  ),
  mail: ({ size }: P) => (
    <svg {...base(size)}><rect x="4" y="7" width="24" height="18" rx="3" /><path d="m5 9 11 8 11-8" /></svg>
  ),
  facebook: ({ size }: P) => (
    <svg {...base(size)}><path d="M19 5h-2.5A5.5 5.5 0 0 0 11 10.5V14H8v4.5h3V28h4.5v-9.5h3.4l.6-4.5h-4v-3a1.5 1.5 0 0 1 1.5-1.5H19Z" /></svg>
  ),
  tiktok: ({ size }: P) => (
    <svg {...base(size)}><path d="M18 4v15.5a4.5 4.5 0 1 1-4.5-4.5" /><path d="M18 4c.6 3.6 3 6 6.5 6.4" /></svg>
  ),
  route: ({ size }: P) => (
    <svg {...base(size)}><circle cx="8" cy="24" r="3" /><circle cx="24" cy="8" r="3" /><path d="M11 24h9a4 4 0 0 0 0-8h-8a4 4 0 0 1 0-8h9" /></svg>
  ),
  train: ({ size }: P) => (
    <svg {...base(size)}><rect x="8" y="4" width="16" height="19" rx="4" /><path d="M8 14h16M12 19h.5M19.5 19h.5" /><path d="m11 23-3 5M21 23l3 5" /></svg>
  ),
  wifi: ({ size }: P) => (
    <svg {...base(size)}><path d="M4 12a17 17 0 0 1 24 0M8 16.5a11 11 0 0 1 16 0M12 21a5 5 0 0 1 8 0" /><circle cx="16" cy="25" r="1" fill="currentColor" /></svg>
  ),
  parking: ({ size }: P) => (
    <svg {...base(size)}><rect x="5" y="5" width="22" height="22" rx="5" /><path d="M13 23V9h4.5a4 4 0 0 1 0 8H13" /></svg>
  ),
  users: ({ size }: P) => (
    <svg {...base(size)}><circle cx="12" cy="11" r="4" /><path d="M4 26v-1.5A6.5 6.5 0 0 1 10.5 18h3a6.5 6.5 0 0 1 6.5 6.5V26" /><circle cx="22" cy="10" r="3" /><path d="M22 17a5 5 0 0 1 6 5v2" /></svg>
  ),
  sofa: ({ size }: P) => (
    <svg {...base(size)}><path d="M7 15V11a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4" /><path d="M4 17a3 3 0 0 1 6 0v3h12v-3a3 3 0 0 1 6 0v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" /><path d="M8 25v2M24 25v2" /></svg>
  ),
  sun: ({ size }: P) => (
    <svg {...base(size)}><circle cx="16" cy="16" r="5" /><path d="M16 3v3M16 26v3M3 16h3M26 16h3M6.8 6.8l2.1 2.1M23.1 23.1l2.1 2.1M6.8 25.2l2.1-2.1M23.1 8.9l2.1-2.1" /></svg>
  ),
  game: ({ size }: P) => (
    <svg {...base(size)}><path d="M10 9h12a6 6 0 0 1 6 6v3a5 5 0 0 1-9 3l-1-1h-4l-1 1a5 5 0 0 1-9-3v-3a6 6 0 0 1 6-6Z" /><path d="M10 14v4M8 16h4M21 15h.5M23 17.5h.5" /></svg>
  ),
  close: ({ size }: P) => (
    <svg {...base(size)}><path d="m9 9 14 14M23 9 9 23" /></svg>
  ),
};

export type IconName = keyof typeof Icon;
