"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { searchEntries, type SearchEntry } from "@/lib/search";

const MAX_RESULTS = 12;

export default function GlobalSearch({ entries }: { entries: SearchEntry[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => searchEntries(entries, query), [entries, query]);
  const visible = results.slice(0, MAX_RESULTS);
  const showPanel = open && query.trim().length > 0;

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  function go(entry: SearchEntry) {
    setOpen(false);
    if (entry.external) {
      window.open(entry.href, "_blank", "noopener,noreferrer");
      return;
    }
    router.push(entry.href);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (!showPanel || visible.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current) => (current + 1) % visible.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) => (current - 1 + visible.length) % visible.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const entry = visible[active];
      if (entry) go(entry);
    }
  }

  function rowBody(entry: SearchEntry) {
    return (
      <>
        <span className="min-w-0">
          <span className="block truncate text-sm text-text-primary">
            {entry.name}
          </span>
          {entry.description && (
            <span className="mt-0.5 block truncate text-xs text-text-muted">
              {entry.description}
            </span>
          )}
        </span>
        <span className="shrink-0 rounded-full bg-accent-soft px-2 py-0.5 text-[11px] text-accent-strong">
          {entry.category}
        </span>
      </>
    );
  }

  return (
    <div ref={boxRef} className="relative">
      <div className="relative">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
        >
          <circle cx="9" cy="9" r="5.5" />
          <path d="m13.2 13.2 3.3 3.3" strokeLinecap="round" />
        </svg>

        <input
          type="text"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="搜索博客、工具、AI、娱乐中的链接..."
          aria-label="全局搜索"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls="global-search-results"
          aria-autocomplete="list"
          autoComplete="off"
          className="field py-3.5 pl-11 pr-11 text-base"
        />

        {query && (
          <button
            type="button"
            aria-label="清空搜索"
            onClick={() => {
              setQuery("");
              setActive(0);
              setOpen(false);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-text-muted transition-colors duration-200 hover:bg-surface-hover hover:text-text-primary"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="h-4 w-4"
            >
              <path d="m5 5 10 10M15 5 5 15" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>

      {showPanel && (
        <div
          id="global-search-results"
          role="listbox"
          className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-border bg-surface shadow-soft"
        >
          {visible.length === 0 ? (
            <p className="px-5 py-6 text-sm text-text-secondary">
              没有找到与“{query.trim()}”相关的内容
            </p>
          ) : (
            <>
              <ul className="max-h-80 overflow-y-auto py-1.5">
                {visible.map((entry, index) => {
                  const className = `flex w-full items-center justify-between gap-3 px-5 py-2.5 text-left transition-colors duration-150 ${
                    index === active ? "bg-surface-hover" : ""
                  }`;

                  return (
                    <li
                      key={`${entry.category}-${entry.href}`}
                      role="option"
                      aria-selected={index === active}
                    >
                      {entry.external ? (
                        <a
                          href={entry.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={className}
                          onClick={() => setOpen(false)}
                          onMouseEnter={() => setActive(index)}
                        >
                          {rowBody(entry)}
                        </a>
                      ) : (
                        <Link
                          href={entry.href}
                          className={className}
                          onClick={() => setOpen(false)}
                          onMouseEnter={() => setActive(index)}
                        >
                          {rowBody(entry)}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>

              <p className="border-t border-border px-5 py-2.5 text-xs text-text-muted">
                {results.length > MAX_RESULTS
                  ? `共 ${results.length} 项，仅显示前 ${MAX_RESULTS} 项`
                  : `共 ${results.length} 项`}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
