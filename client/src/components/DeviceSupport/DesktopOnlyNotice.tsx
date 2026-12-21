import { useEffect, useState } from "react";

const SMALL_SCREEN_QUERY = "(max-width: 900px)";

function useIsSmallScreen() {
  const [isSmall, setIsSmall] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia(SMALL_SCREEN_QUERY).matches;
  });

  useEffect(() => {
    const media = window.matchMedia(SMALL_SCREEN_QUERY);
    const onChange = (event: MediaQueryListEvent) => setIsSmall(event.matches);

    setIsSmall(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return isSmall;
}

export function DesktopOnlyNotice() {
  const isSmall = useIsSmallScreen();

  if (!isSmall) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="desktop-only-title"
      aria-describedby="desktop-only-description"
      className="fixed inset-0 z-[100] overflow-y-auto bg-background/85 backdrop-blur-sm"
    >
      <div className="flex min-h-full items-center justify-center p-6">
        <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 text-center shadow-2xl">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
            <svg
              className="h-7 w-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="13" rx="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
            POS System
          </p>

          <h1
            id="desktop-only-title"
            className="mt-2 text-2xl font-semibold text-foreground"
          >
            This app is made for desktop
          </h1>

          <p
            id="desktop-only-description"
            className="mt-3 text-sm leading-6 text-muted-foreground"
          >
            POS System works best on a desktop or laptop. On phones and small
            tablets, some screens and actions may be cramped or unavailable.
            Please open it on a larger screen for the full experience.
          </p>

          <div className="mt-6 rounded-xl bg-muted px-4 py-3 text-xs text-muted-foreground">
            Recommended: desktop or laptop with a browser window at least
            1024px wide.
          </div>
        </div>
      </div>
    </div>
  );
}