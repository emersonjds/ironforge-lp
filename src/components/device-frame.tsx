import type { ReactNode } from "react";

const FRAME_CLASS = {
  phone:
    "relative aspect-[390/844] overflow-hidden rounded-[2.25rem] border-[10px] border-ink bg-ink shadow-2xl ring-1 ring-white/15 before:absolute before:top-2 before:left-1/2 before:z-10 before:h-[22px] before:w-[30%] before:-translate-x-1/2 before:rounded-full before:bg-ink",
  laptop:
    "overflow-hidden rounded-t-[14px] border-8 border-ink border-b-[14px] bg-ink shadow-2xl ring-1 ring-white/15",
} as const;

export const DeviceFrame = ({
  kind,
  children,
}: {
  kind: keyof typeof FRAME_CLASS;
  children: ReactNode;
}) => (
  <div data-device={kind} className={FRAME_CLASS[kind]}>
    {children}
  </div>
);
