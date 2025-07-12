import type { SVGProps } from 'react';

export function AppLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <path d="M12 20h-5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5" />
      <path d="M12 20h5a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-5" />
      <path d="M12 12h10" />
      <path d="M2 12h10" />
    </svg>
  );
}
