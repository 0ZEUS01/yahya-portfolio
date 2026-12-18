"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
  const player = useRef<HTMLVideoElement>(null);
  const [captions, setCaptions] = useState(false);
  // Localized portfolio videos have a matching poster and WebVTT file.
  const base =
    videoUrl?.startsWith("/videos/") && videoUrl.endsWith(".mp4")
      ? videoUrl.slice(0, -4)
      : undefined;
  const image = imageUrl || "/images/project-placeholder.svg";
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const slides = videoUrl
    ? [videoUrl, ...(imageUrl ? [imageUrl] : []), ...gallery]
    : [image, ...gallery];
  const video = index === 0 ? videoUrl : undefined;
  useEffect(() => {
    const tracks = player.current?.textTracks;
    if (!tracks || !base) return;
    const sync = () => setCaptions(tracks[0]?.mode === "showing");
    sync();
    tracks.addEventListener("change", sync);
    return () => tracks.removeEventListener("change", sync);
  }, [open, video, base]);

  function move(n: number) {
    setZoom(false);
    setIndex((i) => (i + n + slides.length) % slides.length);
  }
  const fr = lang === "fr";
  const englishDemo = fr && videoUrl?.startsWith("/videos/en/");
  const action = englishDemo
    ? "Vidéo en anglais · ST français"
    : videoUrl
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
        className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-lg border border-[var(--border-stone)] bg-[var(--bg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-burgundy)]"
      >
        {(base || imageUrl || !videoUrl) && (
          <Image
            src={base ? `${base}.jpg` : image}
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
              ? "absolute bottom-2 left-2 flex items-center gap-2 rounded-full bg-black/80 px-3 py-1.5 text-xs font-bold text-white group-hover:bg-[var(--accent-burgundy)]"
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
        className={`fixed inset-0 m-auto overflow-visible border-0 bg-transparent p-0 backdrop:bg-black/85 ${
          base && index === 0
            ? "aspect-video w-[min(80vw,142dvh)]"
            : "h-[80dvh] w-[80vw]"
        }`}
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
            {video && base && (
              <button
                type="button"
                aria-label={fr ? "Sous-titres français" : "English captions"}
                aria-pressed={captions}
                className="cursor-pointer rounded-md border border-white/50 bg-black/75 px-3 py-1 font-bold text-white aria-pressed:bg-white aria-pressed:text-black"
                onClick={() => {
                  const track = player.current?.textTracks[0];
                  if (track)
                    track.mode =
                      track.mode === "showing" ? "disabled" : "showing";
                }}
              >
                CC
              </button>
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
              ref={player}
              src={video}
              aria-label={title}
              controls
              autoPlay
              playsInline
              className="size-full bg-black object-contain"
            >
              {base && (
                <track
                  kind="captions"
                  src={englishDemo ? `${base}.fr.vtt` : `${base}.vtt`}
                  default={englishDemo}
                  srcLang={lang}
                  label={fr ? "Français" : "English"}
                />
              )}
            </video>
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
