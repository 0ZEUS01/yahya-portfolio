"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Locale } from "@/locale";

interface ProjectMediaProps {
  title: string;
  lang: Locale;
  imageUrl?: string;
  videoUrl?: string;
  gallery?: string[];
}

export function ProjectMedia({
  title,
  lang,
  imageUrl,
  videoUrl,
  gallery = [],
}: ProjectMediaProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const image = imageUrl || "/images/project-placeholder.svg";
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const slides = videoUrl
    ? [videoUrl, ...(imageUrl ? [imageUrl] : []), ...gallery]
    : [image, ...gallery];
  const video = index === 0 ? videoUrl : undefined;
  function move(n: number) {
    setZoom(false);
    setIndex((i) => (i + n + slides.length) % slides.length);
  }
  const fr = lang === "fr";
  const action = videoUrl
    ? fr
      ? "Voir la vidéo"
      : "Watch video"
    : fr
      ? "Agrandir l’image"
      : "Enlarge image";

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`${action} — ${title}`}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-lg border border-[var(--border-stone)] bg-[var(--bg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-burgundy)]"
      >
        {(imageUrl || !videoUrl) && (
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 900px) 100vw, 850px"
            className="object-contain motion-safe:transition-transform motion-safe:group-hover:scale-105"
          />
        )}
        <span
          aria-hidden="true"
          className={
            videoUrl
              ? "absolute inset-0 flex items-center justify-center gap-2 bg-black/60 text-sm font-bold text-white"
              : "absolute right-2 bottom-2 rounded-md bg-black/75 p-2 text-white"
          }
        >
          {videoUrl ? (
            `▶ ${action}`
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M2 8V2h6m4 0h6v6m0 4v6h-6m-4 0H2v-6" />
            </svg>
          )}
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => {
          setOpen(false);
          setIndex(0);
          setZoom(false);
        }}
        onKeyDown={(e) => {
          if (
            slides.length > 1 &&
            !video &&
            (e.key === "ArrowLeft" || e.key === "ArrowRight")
          ) {
            e.preventDefault();
            move(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="fixed inset-0 m-auto h-[80dvh] w-[80vw] overflow-visible border-0 bg-transparent p-0 backdrop:bg-black/85"
      >
        <button
          type="button"
          aria-label={fr ? "Fermer" : "Close"}
          className="absolute -top-4 -right-4 z-10 grid size-10 cursor-pointer place-items-center rounded-full border border-white/40 bg-black p-0 text-white hover:bg-[var(--accent-burgundy)]"
          onClick={() => dialog.current?.close()}
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 4l12 12M16 4 4 16" />
          </svg>
        </button>
        {open && (
          <div className="absolute left-0 -top-10 flex items-center gap-3 text-sm text-white">
            {slides.length > 1 && (
              <>
                <button
                  className="cursor-pointer p-1"
                  aria-label={fr ? "Précédent" : "Previous"}
                  onClick={() => move(-1)}
                >
                  ←
                </button>
                <span aria-live="polite">
                  {index + 1} / {slides.length}
                </span>
                <button
                  className="cursor-pointer p-1"
                  aria-label={fr ? "Suivant" : "Next"}
                  onClick={() => move(1)}
                >
                  →
                </button>
              </>
            )}
            {!video && (
              <button
                className="cursor-pointer rounded bg-black/75 px-3 py-1"
                onClick={() => setZoom(!zoom)}
              >
                {zoom ? (fr ? "Ajuster" : "Fit") : "Zoom +"}
              </button>
            )}
          </div>
        )}
        {open &&
          (!video ? (
            <div key={index} className="size-full overflow-auto">
              <div
                className={
                  zoom ? "relative h-[200%] w-[200%]" : "relative size-full"
                }
              >
                <Image
                  src={slides[index]}
                  alt={title}
                  fill
                  sizes={zoom ? "160vw" : "80vw"}
                  loading="eager"
                  className="object-contain"
                />
              </div>
            </div>
          ) : /\.(mp4|webm|ogv)(?:[?#]|$)/i.test(video) ? (
            <video
              src={video}
              aria-label={title}
              controls
              autoPlay
              playsInline
              className="size-full bg-black object-contain"
            />
          ) : (
            <iframe
              src={video}
              title={title}
              className="size-full bg-black"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ))}
      </dialog>
    </>
  );
}
