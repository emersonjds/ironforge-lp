import type { ReactNode } from "react";

const FRAME_CLASS = {
  laptop:
    "overflow-hidden rounded-t-[14px] border-8 border-(--mock-chrome) border-b-[14px] bg-(--mock-chrome) shadow-2xl ring-1 ring-white/15",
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
