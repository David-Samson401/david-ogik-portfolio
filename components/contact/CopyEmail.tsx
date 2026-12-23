"use client";

import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { site } from "@/lib/site";

export default function CopyEmail() {
  const { copied, copy } = useCopyToClipboard();

  return (
    <button
      type="button"
      onClick={() => copy(site.email)}
      className="button button-quiet mt-5 flex cursor-pointer text-base"
    >
      <span aria-live="polite">{copied ? "Email address copied" : "Copy email address"}</span>
    </button>
  );
}
