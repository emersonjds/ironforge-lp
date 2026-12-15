import type { ReactNode } from "react";

const FRAME_CLASS = {
  phone:
    "overflow-hidden rounded-[2rem] border-[6px] border-gray-900 bg-gray-900 shadow-xl",
  laptop:
    "overflow-hidden rounded-t-xl border-[6px] border-b-[14px] border-gray-900 bg-gray-900 shadow-xl",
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
