"use client";

import { useState } from "react";

const labels = {
  ready: "Copy email address",
  copied: "Copied",
  failed: "Couldn't copy. Select the address instead.",
};

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<keyof typeof labels>("ready");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="needs-js min-h-11 cursor-pointer rounded-md border border-ink px-4 py-2 font-semibold hover:bg-wash"
    >
      <span aria-live="polite">{labels[state]}</span>
    </button>
  );
}
