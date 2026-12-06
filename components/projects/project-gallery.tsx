"use client";

import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { Photo } from "@/components/ui/photo";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import type { GalleryPhoto } from "@/types/project";

const slideVariants = {
  enter: (direction: number) => ({ opacity: 0.2, x: direction * 34, scale: 0.98 }),
  show: { opacity: 1, x: 0, scale: 1 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -24, scale: 0.99 }),
} satisfies Variants;

export function ProjectGallery({ gallery }: { gallery: readonly GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [{ index, direction }, setSlide] = useState({ index: 0, direction: 0 });
  const reduce = usePrefersReducedMotion();
  const current = gallery[index];

  useScrollLock(open);

  function show(event: MouseEvent<HTMLButtonElement>, photoIndex: number) {
    trigger.current = event.currentTarget;
    setSlide({ index: photoIndex, direction: 0 });
    dialog.current?.showModal();
    closeButton.current?.focus();
    setOpen(true);
  }

  function close() {
    dialog.current?.close();
    setOpen(false);
    trigger.current?.focus();
  }

  function change(delta: number) {
    setSlide(({ index }) => ({
      index: (index + delta + gallery.length) % gallery.length,
      direction: delta,
    }));
  }

  function keyboard(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      change(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <>
      <div className="gallery-grid">
        {gallery.map(({ photo, caption }, photoIndex) => (
          <figure key={photo}>
            <button
              type="button"
              className="gallery-trigger"
              aria-label={`Powiększ zdjęcie ${photoIndex + 1}: ${caption}`}
              onClick={(event) => show(event, photoIndex)}
            >
              <Photo photo={photo} sizes="(max-width: 760px) 92vw, 46vw" />
              <span>
                <Maximize2 size={18} aria-hidden="true" />
              </span>
            </button>
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Powiększona galeria"
        onKeyDown={keyboard}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="lightbox-content">
          <button
            ref={closeButton}
            type="button"
            className="lightbox-close"
            onClick={close}
            aria-label="Zamknij galerię"
          >
            <X aria-hidden="true" />
          </button>
          <div className="lightbox-stage">
            {open && (
              <AnimatePresence custom={direction}>
                <motion.div
                  key={current.photo}
                  className="lightbox-photo"
                  custom={direction}
                  variants={slideVariants}
                  initial={reduce ? false : "enter"}
                  animate="show"
                  exit={reduce ? undefined : "exit"}
                  transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Photo photo={current.photo} priority sizes="(max-width: 760px) 94vw, 76vw" />
                </motion.div>
              </AnimatePresence>
            )}
          </div>
          <div className="lightbox-controls">
            <button type="button" onClick={() => change(-1)} aria-label="Poprzednie zdjęcie">
              <ArrowLeft aria-hidden="true" />
            </button>
            <p role="status">
              <span>
                {index + 1} / {gallery.length}
              </span>{" "}
              {current.caption}
            </p>
            <button type="button" onClick={() => change(1)} aria-label="Następne zdjęcie">
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
