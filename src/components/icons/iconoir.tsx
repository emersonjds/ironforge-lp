// Paths from Iconoir (https://github.com/iconoir-icons/iconoir), MIT License, Copyright (c) 2021 Luca Burgio.

import type { ReactNode } from "react";

const outline = (paths: ReactNode) => () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-6 shrink-0"
  >
    {paths}
  </svg>
);

export const ArrowRightIconoir = outline(
  <path d="M3 12L21 12M21 12L12.5 3.5M21 12L12.5 20.5" />,
);

export const EditPencilIconoir = outline(
  <path d="M14.3632 5.65156L15.8431 4.17157C16.6242 3.39052 17.8905 3.39052 18.6716 4.17157L20.0858 5.58579C20.8668 6.36683 20.8668 7.63316 20.0858 8.41421L18.6058 9.8942M14.3632 5.65156L4.74749 15.2672C4.41542 15.5993 4.21079 16.0376 4.16947 16.5054L3.92738 19.2459C3.87261 19.8659 4.39148 20.3848 5.0115 20.33L7.75191 20.0879C8.21972 20.0466 8.65806 19.8419 8.99013 19.5099L18.6058 9.8942M14.3632 5.65156L18.6058 9.8942" />,
);

export const GroupIconoir = outline(
  <>
    <path d="M1 20V19C1 15.134 4.13401 12 8 12C11.866 12 15 15.134 15 19V20" />
    <path d="M13 14C13 11.2386 15.2386 9 18 9C20.7614 9 23 11.2386 23 14V14.5" />
    <path d="M8 12C10.2091 12 12 10.2091 12 8C12 5.79086 10.2091 4 8 4C5.79086 4 4 5.79086 4 8C4 10.2091 5.79086 12 8 12Z" />
    <path d="M18 9C19.6569 9 21 7.65685 21 6C21 4.34315 19.6569 3 18 3C16.3431 3 15 4.34315 15 6C15 7.65685 16.3431 9 18 9Z" />
  </>,
);

export const GraphUpIconoir = outline(
  <>
    <path d="M20 20H4V4" />
    <path d="M4 16.5L12 9L15 12L19.5 7.5" />
  </>,
);
