"use client";

import { useRef } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";

/** An image that opens full size in a dialog. Keyboard: Enter opens, Esc closes. */
export function ZoomImage({
  src,
  alt,
  width,
  height,
  sizes,
  className = "",
  priority,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className={`group relative block w-full cursor-zoom-in text-left ${className}`}
        aria-label={`Enlarge image: ${alt}`}
      >
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} className="h-auto w-full" />
        <span className="pointer-events-none absolute right-2 top-2 inline-flex items-center gap-1 bg-text-primary/80 px-1.5 py-1 font-mono text-[10px] uppercase tracking-wider text-bg-surface opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 className="h-3 w-3" aria-hidden="true" /> Enlarge
        </span>
      </button>
      <dialog
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        className="m-auto max-h-[94vh] max-w-[min(96vw,1500px)] bg-transparent p-0 backdrop:bg-black/80"
        aria-label={alt}
      >
        <div className="relative">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="96vw"
            className="h-auto max-h-[90vh] w-auto max-w-full object-contain"
          />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="absolute right-2 top-2 inline-flex items-center gap-1 bg-black/80 px-2.5 py-1.5 text-sm text-white hover:bg-black"
            autoFocus
          >
            <X className="h-4 w-4" aria-hidden="true" /> Close
          </button>
        </div>
      </dialog>
    </>
  );
}
