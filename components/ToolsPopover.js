"use client";

import { useEffect, useId, useRef, useState } from "react";

// A stat whose details (grouped tool chips) open in a popover.
// Opens on hover (mouse), keyboard focus or tap; closes on Escape,
// tapping or clicking outside, or moving the mouse away.
export default function ToolsPopover({ groups, label, children }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);
  const closeTimer = useRef(null);
  const id = useId();

  const cancelClose = () => clearTimeout(closeTimer.current);
  const closeSoon = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 160);
  };
  const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  useEffect(() => cancelClose, []);

  return (
    <div
      ref={wrapRef}
      className={`tools-pop ${open ? "is-open" : ""}`}
      onMouseEnter={() => {
        if (!canHover()) return;
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={() => {
        if (canHover()) closeSoon();
      }}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="tools-pop-trigger"
        aria-expanded={open}
        aria-controls={id}
        onFocus={(e) => {
          // Keyboard focus opens it. A tap also focuses the button, but the
          // click handler below takes care of taps.
          if (e.currentTarget.matches(":focus-visible")) setOpen(true);
        }}
        onClick={() => {
          // With a mouse, hover already opened it; a click keeps it open.
          if (canHover()) setOpen(true);
          else setOpen((v) => !v);
        }}
      >
        {children}
        <span className="tools-pop-hint">
          See the tools
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>

      <div id={id} className="tools-pop-panel" role="region" aria-label={label} hidden={!open}>
        {groups.map((g) => (
          <div key={g.name} className="tools-pop-group">
            <p className="tools-pop-heading">{g.name}</p>
            <ul className="tags tags-small">
              {g.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
