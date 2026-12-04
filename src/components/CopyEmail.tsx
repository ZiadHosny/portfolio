"use client";
import { useEffect, useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

type Props = { email: string; copy: string; copied: string };

/** The email address as text, with a button that copies it to the clipboard. */
export const CopyEmail = ({ email, copy, copied }: Props) => {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const id = setTimeout(() => setDone(false), 2000);
    return () => clearTimeout(id);
  }, [done]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
    } catch {
      // Clipboard blocked (old browser / insecure context): select the text so the user can copy it.
      const el = document.getElementById("contact-email");
      if (el) window.getSelection()?.selectAllChildren(el);
    }
  };

  return (
    <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1.5 ps-4 pe-1.5 font-mono text-sm text-muted">
      <span id="contact-email" dir="ltr" className="select-all">
        {email}
      </span>
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-fg transition hover:bg-white/20"
      >
        {done ? <FiCheck aria-hidden="true" className="text-green" /> : <FiCopy aria-hidden="true" />}
        <span aria-live="polite">{done ? copied : copy}</span>
      </button>
    </div>
  );
};
