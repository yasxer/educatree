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
};
