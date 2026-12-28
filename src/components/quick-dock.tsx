"use client";

import { MousePointerClick } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useApplyModal } from "@/components/apply-modal";

const WHATSAPP_HREF = `https://wa.me/919840012399?text=${encodeURIComponent(
  "Hello CLICK4LOANS, I would like to enquire about a loan.",
)}`;

function WhatsAppIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.15.12.31.02.5-.1.2-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.37 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.2-.29.39-.24.65-.15.27.1 1.7.8 1.99.95.29.15.48.22.55.34.08.12.08.7-.16 1.38Z" />
    </svg>
  );
}

export function QuickDock() {
  const { openApplyModal } = useApplyModal();
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const idleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const HERO_THRESHOLD = 260;
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastY;

      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }

      if (currentY < HERO_THRESHOLD) {
        // Stay hidden over the hero section / top of page
        setIsVisible(false);
        lastY = currentY;
        return;
      }

      if (delta > 8) {
        // Tuck away while actively scrolling down
        setIsVisible(false);
      } else if (delta < -8) {
        // Come back immediately on scroll up
        setIsVisible(true);
      }

      // Gently come back once the user pauses scrolling past the hero
      idleTimerRef.current = window.setTimeout(() => {
        if (window.scrollY >= HERO_THRESHOLD) {
          setIsVisible(true);
        }
      }, 900);

      lastY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const shown = isVisible || isHovered;

  return (
    <aside
      className={`quick-dock${shown ? " is-visible" : ""}`}
      aria-label="Quick actions"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noreferrer"
        className="quick-dock-item quick-dock-call"
        aria-label="WhatsApp"
      >
        <span className="quick-dock-expand" aria-hidden="true">
          WhatsApp
        </span>
        <span className="quick-dock-icon">
          <WhatsAppIcon size={19} />
        </span>
      </a>

      <button
        type="button"
        className="quick-dock-item quick-dock-apply"
        onClick={() => openApplyModal()}
        aria-label="Quick Apply"
      >
        <span className="quick-dock-icon">
          <MousePointerClick size={18} aria-hidden="true" />
        </span>
        <span className="quick-dock-label">
          Quick <br />
          Apply
        </span>
      </button>
    </aside>
  );
}
