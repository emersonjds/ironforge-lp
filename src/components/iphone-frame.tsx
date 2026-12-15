import type { ReactNode } from "react";

const BUTTONS = ["action", "volume-up", "volume-down", "power"];

export const IphoneFrame = ({ children }: { children: ReactNode }) => (
  <div data-device="phone" className="iphone">
    {BUTTONS.map((button) => (
      <span
        key={button}
        aria-hidden="true"
        data-part="button"
        className={`iphone-button iphone-${button}`}
      />
    ))}
    <div className="iphone-bezel">
      <div data-part="screen" className="iphone-screen">
        {children}
        <div
          aria-hidden="true"
          data-part="status-bar"
          className="iphone-status"
        >
          <span>9:41</span>
          <span className="flex items-center gap-[1.2cqw]">
            <svg
              aria-hidden="true"
              viewBox="0 0 18 12"
              className="h-[2.6cqw]"
              fill="currentColor"
            >
              <rect x="0" y="8" width="3" height="4" rx="1" />
              <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
              <rect x="10" y="3" width="3" height="9" rx="1" />
              <rect x="15" y="0" width="3" height="12" rx="1" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 12"
              className="h-[2.6cqw]"
              fill="currentColor"
            >
              <path d="M8 2.5c2.3 0 4.4.9 6 2.4l1.3-1.4A10.6 10.6 0 0 0 8 .5 10.6 10.6 0 0 0 .7 3.5L2 4.9a8.6 8.6 0 0 1 6-2.4Zm0 4c1.2 0 2.3.5 3.2 1.3l1.3-1.5A6.6 6.6 0 0 0 8 4.5a6.6 6.6 0 0 0-4.5 1.8l1.3 1.5c.9-.8 2-1.3 3.2-1.3Zm0 4L10 9a2.8 2.8 0 0 0-4 0Z" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 27 13"
              className="h-[2.8cqw]"
              fill="none"
            >
              <rect
                x="0.5"
                y="0.5"
                width="23"
                height="12"
                rx="3.5"
                stroke="currentColor"
                opacity="0.4"
              />
              <rect
                x="2"
                y="2"
                width="16"
                height="9"
                rx="2"
                fill="currentColor"
              />
              <path
                d="M25 4.5v4a2 2 0 0 0 0-4Z"
                fill="currentColor"
                opacity="0.4"
              />
            </svg>
          </span>
        </div>
        <span aria-hidden="true" data-part="island" className="iphone-island" />
        <span
          aria-hidden="true"
          data-part="home-indicator"
          className="iphone-home"
        />
        <span aria-hidden="true" className="iphone-glare" />
      </div>
    </div>
  </div>
);
