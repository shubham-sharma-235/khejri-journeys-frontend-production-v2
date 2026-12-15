"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { ImageAsset } from "@/types/travel";
import { cn } from "@/lib/utils";

/**
 * Editorial three-up gallery with an accessible lightbox built on the native
 * <dialog> element (focus trapping, Escape to close, arrow keys to navigate).
 */
export function ImageGallery({ images, title }: { images: ImageAsset[]; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    dlg.addEventListener("keydown", onKey);
    dlg.addEventListener("close", onClose);
    return () => {
      dlg.removeEventListener("keydown", onKey);
      dlg.removeEventListener("close", onClose);
    };
  }, [step]);

  const layout = ["md:col-span-7 md:row-span-2 aspect-[4/3] md:aspect-auto", "md:col-span-5 aspect-[4/3]", "md:col-span-5 aspect-[4/3]"];

  return (
    <>
      <ul className="grid gap-3 md:grid-cols-12 md:grid-rows-2">
        {images.slice(0, 3).map((img, i) => (
          <li key={img.src} className={cn("relative overflow-hidden rounded-card bg-sand", layout[i])}>
            <button type="button" onClick={() => open(i)} className="group block h-full w-full" aria-label={`View larger: ${img.alt}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={i === 0 ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 40vw, 100vw"}
                className="object-cover transition-transform duration-[1.2s] ease-(--ease-premium) group-hover:scale-[1.04] motion-reduce:transition-none"
              />
              <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-forest opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
                <Expand className="h-4 w-4" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`${title} gallery`}
        className="m-auto h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-charcoal/92"
        onClick={(e) => e.target === dialogRef.current && close()}
      >
        {index !== null && (
          <div className="on-dark flex h-full w-full flex-col items-center justify-center p-4 sm:p-10">
            <button type="button" onClick={close} className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20">
              <X className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">Close gallery</span>
            </button>
            <figure className="relative flex w-full max-w-6xl flex-1 flex-col">
              <div className="relative flex-1">
                <Image src={images[index].src} alt={images[index].alt} fill sizes="100vw" className="object-contain" />
              </div>
              <figcaption className="mt-4 text-center text-[0.9rem] text-ivory/85">
                {images[index].alt} <span className="text-ivory/60">· {index + 1} / {images.length}</span>
              </figcaption>
            </figure>
            {images.length > 1 && (
              <div className="mt-4 flex gap-3">
                <button type="button" onClick={() => step(-1)} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20">
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">Previous image</span>
                </button>
                <button type="button" onClick={() => step(1)} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20">
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">Next image</span>
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
