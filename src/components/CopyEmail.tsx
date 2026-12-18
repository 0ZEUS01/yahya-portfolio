"use client";
import { useState } from "react";
export function CopyEmail({ email, fr }: { email: string; fr: boolean }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus(fr ? "Copié !" : "Copied!");
    } catch {
      setStatus(
        fr
          ? "Sélectionnez l’adresse pour la copier"
          : "Select the address to copy it",
      );
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="cursor-pointer text-xs font-bold underline underline-offset-4"
      aria-live="polite"
    >
      {status || (fr ? "Copier" : "Copy email")}
    </button>
  );
}
