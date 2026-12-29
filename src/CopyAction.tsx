import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useSite } from "./store";

export function CopyAction({
  text,
  label,
  doneLabel,
}: {
  text: string;
  label: string;
  doneLabel?: string;
}) {
  const { t } = useSite();
  const [message, set] = useState("");
  useEffect(() => {
    if (!message) return;
    const reset = setTimeout(() => set(""), 2200);
    return () => clearTimeout(reset);
  }, [message]);
  const copied = Boolean(message);
  return (
    <button
      className={copied ? "copy-action copied" : "copy-action"}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          set(doneLabel || t("Copied", "Tersalin"));
        } catch {
          window.prompt(t("Copy text", "Salin teks"), text);
        }
      }}
      type="button"
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
      <span aria-live="polite">{message || label}</span>
    </button>
  );
}
