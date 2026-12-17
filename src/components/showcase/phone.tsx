import type { ReactNode } from "react";
import { IphoneFrame } from "../iphone-frame";

export const Phone = ({
  label,
  children,
  className = "w-[232px] lg:w-[300px]",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) => (
  <div role="img" aria-label={label} className={className}>
    <IphoneFrame>
      <div aria-hidden="true" className="h-full">
        {children}
      </div>
    </IphoneFrame>
  </div>
);
