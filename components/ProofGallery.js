"use client";

import { useRef, useState } from "react";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Grid of dashboard screenshots; selecting one opens it full size.
export default function ProofGallery({ items }) {
  const dialogRef = useRef(null);
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState("All");
  const projects = ["All", ...Array.from(new Set(items.map((i) => i.project)))];
  const shown = filter === "All" ? items : items.filter((i) => i.project === filter);

  function open(item) {
    setActive(item);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <div className="filters" role="group" aria-label="Filter screenshots by project">
        {projects.map((p) => (
          <button
            key={p}
            type="button"
            className={`chip ${filter === p ? "chip-active" : ""}`}
            aria-pressed={filter === p}
            onClick={() => setFilter(p)}
          >
            {p}
          </button>
        ))}
      </div>

      <ul className="proof-grid">
        {shown.map((item) => (
          <li key={item.file}>
            <button type="button" className="proof-card" onClick={() => open(item)}>
              <span className="proof-image">
                <img src={`${base}/proof/${item.file}`} alt={item.caption} loading="lazy" />
              </span>
              <span className="proof-text">
                <span className="proof-project">{item.project}</span>
                <span className="proof-title">{item.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-label={active ? active.title : "Screenshot"}
      >
        {active && (
          <figure>
            <img src={`${base}/proof/${active.file}`} alt={active.caption} />
            <figcaption>
              <strong>{active.title}</strong>
              <span>{active.caption}</span>
            </figcaption>
          </figure>
        )}
        <button type="button" className="lightbox-close" onClick={close}>
          Close
        </button>
      </dialog>
    </>
  );
}
