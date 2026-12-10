"use client";

import Link from "next/link";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

// Devices with a real hover (mouse/trackpad) keep the hover captions and the
// image links. Touch devices get tap-to-show captions and no image links.
const HOVER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeHover(onChange: () => void) {
  const mq = window.matchMedia(HOVER_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function useCanHover() {
  return useSyncExternalStore(
    subscribeHover,
    () => window.matchMedia(HOVER_QUERY).matches,
    // The server renders the desktop version (links); touch devices switch
    // after hydration.
    () => true,
  );
}

type CaptionContextValue = {
  openId: string | null;
  setOpenId: (id: string | null) => void;
};

const CaptionContext = createContext<CaptionContextValue | null>(null);

/** Shares which caption is open, so only one shows at a time. */
export function CaptionGroup({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState<string | null>(null);

  // A tap anywhere that isn't an image tile closes the open caption.
  useEffect(() => {
    if (!openId) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.("[data-caption-tile]")) setOpenId(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openId]);

  return (
    <CaptionContext.Provider value={{ openId, setOpenId }}>{children}</CaptionContext.Provider>
  );
}

type CaptionTileProps = {
  caption: ReactNode;
  className?: string;
  children: ReactNode;
  /** Desktop-only link for the image. */
  href?: string;
  /** Open href in a new tab. */
  external?: boolean;
  ariaLabel?: string;
};

export default function CaptionTile({
  caption,
  className = "",
  children,
  href,
  external,
  ariaLabel,
}: CaptionTileProps) {
  const id = useId();
  const ctx = useContext(CaptionContext);
  const canHover = useCanHover();

  const open = !canHover && ctx?.openId === id;
  const visibility = open ? "opacity-100" : "opacity-0 group-hover:opacity-100";

  const overlay = (
    <>
      <div
        className={`pointer-events-none absolute inset-0 bg-brick/60 transition-opacity duration-200 ${visibility}`}
      />
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center px-3 transition-opacity duration-200 ${visibility}`}
      >
        <span className="text-center text-base text-marigold drop-shadow-md">{caption}</span>
      </div>
    </>
  );

  const tileClass = `group relative ${className}`;

  // Touch: the whole image is a toggle for its caption.
  if (!canHover) {
    return (
      <button
        type="button"
        data-caption-tile
        aria-expanded={open}
        onClick={() => ctx?.setOpenId(open ? null : id)}
        className={`${tileClass} cursor-pointer text-left`}
      >
        {children}
        {overlay}
      </button>
    );
  }

  // Hover devices: same as before, optionally linked.
  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={tileClass}
      >
        {children}
        {overlay}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={tileClass}>
        {children}
        {overlay}
      </Link>
    );
  }
  return (
    <div className={tileClass}>
      {children}
      {overlay}
    </div>
  );
}
