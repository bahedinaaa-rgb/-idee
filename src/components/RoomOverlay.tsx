"use client";

import { useExperience, roomOrder } from "@/store/experience";
import { services } from "@/data/services";

interface RoomOverlayProps {
  onRequestQuote: (serviceSlug: string) => void;
  onViewProjects: (category: string) => void;
}

export function RoomOverlay({ onRequestQuote, onViewProjects }: RoomOverlayProps) {
  const {
    entered,
    currentRoomIndex,
    nextRoom,
    prevRoom,
    goToRoom,
    roomMaterials,
    setRoomMaterial,
  } = useExperience();

  if (!entered) return null;

  const service = services[currentRoomIndex];
  const isFirst = currentRoomIndex === 0;
  const isLast = currentRoomIndex === roomOrder.length - 1;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col items-center gap-4 px-4 pb-6 sm:px-8 sm:pb-10">
      <div className="pointer-events-auto w-full max-w-2xl rounded-xl border border-white/10 bg-black/55 p-5 backdrop-blur-md sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-[var(--gold)]">
              Room {currentRoomIndex + 1} of {roomOrder.length}
            </p>
            <h2 className="font-display mt-1 text-2xl text-[var(--ink)] sm:text-3xl">
              {service.title}
            </h2>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          {service.summary}
        </p>

        {service.materialOptions && (
          <div className="mt-4">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--ink-muted)]">
              Try a finish
            </p>
            <div className="flex flex-wrap gap-2">
              {service.materialOptions.map((opt) => {
                const selected = roomMaterials[service.room] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setRoomMaterial(service.room, opt.id)}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-colors ${
                      selected
                        ? "border-[var(--gold)] bg-[var(--gold)]/15 text-[var(--gold-soft)]"
                        : "border-white/15 text-[var(--ink-muted)] hover:border-white/40"
                    }`}
                    aria-pressed={selected}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-white/30"
                      style={{ background: opt.swatch }}
                      aria-hidden="true"
                    />
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onViewProjects(service.category)}
            className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--ink)] transition-colors hover:border-white/50"
          >
            View Projects
          </button>
          <button
            type="button"
            onClick={() => onRequestQuote(service.slug)}
            className="rounded-full bg-[var(--gold)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#16140f] transition-transform hover:scale-[1.03]"
          >
            Request a Quote
          </button>
        </div>
      </div>

      <div className="pointer-events-auto flex items-center gap-4">
        <button
          type="button"
          onClick={prevRoom}
          disabled={isFirst}
          aria-label="Previous room"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[var(--ink)] disabled:opacity-30"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Room navigation">
          {roomOrder.map((room, i) => (
            <button
              key={room}
              type="button"
              role="tab"
              aria-selected={i === currentRoomIndex}
              aria-label={services[i].shortTitle}
              onClick={() => goToRoom(i)}
              className={`h-2 rounded-full transition-all ${
                i === currentRoomIndex ? "w-6 bg-[var(--gold)]" : "w-2 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextRoom}
          disabled={isLast}
          aria-label="Next room"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[var(--ink)] disabled:opacity-30"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
