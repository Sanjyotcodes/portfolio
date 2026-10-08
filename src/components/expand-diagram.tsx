"use client";

import { useRef } from "react";
import { Maximize2, X } from "lucide-react";

/** Opens the wide diagram in a full-screen dialog, for reading the detail. */
export function ExpandDiagram({ sourceId, svgId, label }: { sourceId: string; svgId: string; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);

  const open = () => {
    const source = document.getElementById(sourceId);
    if (!source || !dialog.current || !body.current) return;
    // Copy the drawing with fresh IDs so its styles and arrowheads stay unique.
    body.current.innerHTML = source.innerHTML.replaceAll(svgId, `${svgId}-zoom`);
    dialog.current.showModal();
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="hidden items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-text-muted transition-colors hover:bg-bg-elevated hover:text-text-primary md:inline-flex"
      >
        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        Expand
      </button>
      <dialog
        ref={dialog}
        aria-label={label}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onClose={() => {
          if (body.current) body.current.innerHTML = "";
        }}
        className="m-auto max-h-[92vh] w-[min(96vw,1440px)] rounded-xl border border-border bg-bg-surface p-0 backdrop:bg-[#15202c]/60"
      >
        <div className="flex justify-end border-b border-border px-3 py-2">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-text-muted hover:bg-bg-elevated hover:text-text-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" /> Close
          </button>
        </div>
        <div ref={body} className="diagram overflow-auto p-6 [&_svg]:!max-w-full" role="img" aria-label={label} />
      </dialog>
    </>
  );
}
