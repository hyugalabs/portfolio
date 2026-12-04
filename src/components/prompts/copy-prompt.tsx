"use client";

import { useState } from "react";

/** A prompt in a code box with a Copy button (used on /prompts pages linked from our reels). */
export function CopyPrompt({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="relative rounded-2xl border border-offwhite/10 bg-offwhite/[0.04] p-5 pt-14">
      <button
        type="button"
        onClick={() => {
          navigator.clipboard.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          });
        }}
        className="absolute right-4 top-4 rounded-full bg-coral px-4 py-1.5 text-sm font-semibold text-white transition-transform active:scale-95"
      >
        {copied ? "Copied" : "Copy prompt"}
      </button>
      <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-offwhite/85">{text}</pre>
    </div>
  );
}
