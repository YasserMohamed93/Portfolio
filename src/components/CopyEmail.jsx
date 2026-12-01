"use client";

import { useEffect, useState } from "react";

// Copies the email address to the clipboard, for visitors with no mail app set up.
export function CopyEmail({ email, label, copiedLabel, className }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Older browsers, or pages not served over https.
      const box = document.createElement("textarea");
      box.value = email;
      box.style.position = "fixed";
      box.style.opacity = "0";
      document.body.appendChild(box);
      box.select();
      document.execCommand("copy");
      box.remove();
    }
    setCopied(true);
  }

  return (
    <button type="button" className={className} onClick={copy}>
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
