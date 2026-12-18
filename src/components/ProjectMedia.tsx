"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Locale } from "@/locale";

interface ProjectMediaProps {
  title: string;
  lang: Locale;
  imageUrl?: string;
  videoUrl?: string;
}

export function ProjectMedia({ title, lang, imageUrl, videoUrl }: ProjectMediaProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const image = imageUrl || "/images/project-placeholder.svg";
  const fr = lang === "fr";
  const action = videoUrl
    ? (fr ? "Voir la vidéo" : "Watch video")
    : (fr ? "Agrandir l’image" : "Enlarge image");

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
        className="group relative mb-3.5 block aspect-video w-full cursor-zoom-in overflow-hidden rounded-lg border border-[var(--border-stone)] bg-[var(--bg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-burgundy)]"
      >
        {(imageUrl || !videoUrl) && (
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105"
          />
        )}
        <span aria-hidden="true" className={videoUrl
          ? "absolute inset-0 flex items-center justify-center gap-2 bg-black/60 text-sm font-bold text-white"
          : "absolute right-2 bottom-2 rounded-md bg-black/75 p-2 text-white"}>
          {videoUrl ? `▶ ${action}` : (
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 8V2h6m4 0h6v6m0 4v6h-6m-4 0H2v-6" />
            </svg>
          )}
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => setOpen(false)}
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
          !videoUrl ? (
            <Image src={image} alt={title} fill sizes="80vw" loading="eager" className="object-contain" />
          ) : /\.(mp4|webm|ogv)(?:[?#]|$)/i.test(videoUrl) ? (
            <video src={videoUrl} aria-label={title} controls autoPlay playsInline className="size-full bg-black object-contain" />
          ) : (
            <iframe
              src={videoUrl}
              title={title}
              className="size-full bg-black"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          )
        )}
      </dialog>
    </>
  );
}
