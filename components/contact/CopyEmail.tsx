"use client";

import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { site } from "@/lib/site";

export default function CopyEmail() {
  const { copied, copy } = useCopyToClipboard();

  return (
    <button
      type="button"
      onClick={() => copy(site.email)}
      className="mt-3 block min-h-11 cursor-pointer rounded-md border-2 border-ink px-4 text-base font-semibold hover:bg-mist"
    >
      <span aria-live="polite">{copied ? "Email address copied" : "Copy email address"}</span>
    </button>
  );
}
