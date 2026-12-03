"use client";

import { SafeImage as Image } from "@/components/ui/SafeImage";
import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { useKey } from "@/hooks/useKey";
import { useBrand } from "@/providers/BrandProvider";
import type { Post } from "@/types/brand";
import { cn } from "@/lib/cn";
import { PostMedia } from "./PostMedia";

interface PostViewerProps {
  posts: Post[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}

const SWIPE_PX = 50;

/** Abre um post em tela cheia, no formato de um post do Instagram. */
export function PostViewer({ posts, index, onChange, onClose }: PostViewerProps) {
  const open = index !== null;
  const total = posts.length;

  const go = useCallback(
    (step: number) => index !== null && onChange((index + step + total) % total),
    [index, onChange, total],
  );
  const prev = useCallback(() => go(-1), [go]);
  const next = useCallback(() => go(1), [go]);

  // Esc em fase de captura: fecha só o post, sem fechar a tela de Posts por trás.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopImmediatePropagation();
      onClose();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, onClose]);
  useKey("ArrowLeft", prev, open);
  useKey("ArrowRight", next, open);

  const touchX = useRef<number | null>(null);
  const onTouchStart = (e: TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > SWIPE_PX) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  if (!open) return null;
  const post = posts[index];

  // Portal no <body>: a tela de seção usa transform, que prenderia o "fixed" dentro dela.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Post: ${post.title}`}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex animate-[fade-in_.3s_ease] items-center justify-center bg-black/70 p-3 backdrop-blur-md"
    >
      <button aria-label="Fechar" onClick={onClose} className="absolute top-4 right-4 text-3xl leading-none text-white/80 hover:text-white">
        ✕
      </button>

      <ArrowButton side="left" onClick={prev} />
      <ArrowButton side="right" onClick={next} />

      <article
        key={index}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="w-full max-w-[min(470px,calc((100svh-190px)*.8))] animate-[pop-in_.35s_cubic-bezier(.2,.9,.3,1.15)] overflow-hidden rounded-xl bg-white text-ink shadow-2xl"
      >
        <PostHeader />
        <ViewerMedia post={post} />
        <PostFooter post={post} position={`${index + 1} / ${total}`} />
      </article>
    </div>,
    document.body,
  );
}

function ArrowButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      aria-label={side === "left" ? "Post anterior" : "Próximo post"}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={cn(
        "absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-ink shadow-lg transition hover:bg-white md:flex",
        side === "left" ? "left-6" : "right-6",
      )}
    >
      {side === "left" ? "‹" : "›"}
    </button>
  );
}

function PostHeader() {
  const { handle, logo } = useBrand();
  return (
    <header className="flex items-center gap-3 px-3.5 py-3">
      <span className="rounded-full bg-[conic-gradient(var(--color-brand-yellow),var(--color-accent),var(--color-brand-purple),var(--color-brand-yellow))] p-[2px]">
        <span className="block rounded-full bg-white p-[2px]">
          <Image src={logo.symbol} alt="" width={32} height={32} className="size-8 rounded-full bg-brand-ivory object-contain p-0.5" />
        </span>
      </span>
      <div className="flex items-center gap-1 text-sm font-semibold">
        {handle}
        <svg aria-label="Verificado" width="14" height="14" viewBox="0 0 24 24">
          <path fill="#0095f6" d="M12 1l2.4 2.1 3.2-.4.9 3.1 2.9 1.4-1 3 1 3-2.9 1.4-.9 3.1-3.2-.4L12 23l-2.4-2.1-3.2.4-.9-3.1-2.9-1.4 1-3-1-3 2.9-1.4.9-3.1 3.2.4z" />
          <path fill="none" stroke="#fff" strokeWidth="2.2" d="M7.5 12.2l3 3 6-6" />
        </svg>
      </div>
      <span className="ml-auto text-lg leading-none text-muted">···</span>
    </header>
  );
}

function ViewerMedia({ post }: { post: Post }) {
  const [muted, setMuted] = useState(true);
  return (
    <div className="relative aspect-[4/5] w-full bg-black">
      {post.kind === "video" ? (
        <>
          <video src={post.src} poster={post.poster} autoPlay loop playsInline muted={muted} className="size-full object-cover" />
          <button
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Ativar som" : "Desativar som"}
            className="absolute right-3 bottom-3 flex size-8 items-center justify-center rounded-full bg-black/60 text-sm text-white"
          >
            {muted ? "🔇" : "🔊"}
          </button>
        </>
      ) : (
        <PostMedia post={post} large />
      )}
    </div>
  );
}

const icon = "size-6 stroke-ink stroke-[1.8] fill-none";

function PostFooter({ post, position }: { post: Post; position: string }) {
  const { handle } = useBrand();
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <footer className="px-3.5 pt-3 pb-4">
      <div className="flex items-center gap-4">
        <button aria-label="Curtir" onClick={() => setLiked((v) => !v)} className="transition-transform active:scale-125">
          <svg viewBox="0 0 24 24" className={cn(icon, liked && "fill-[#ff3040] stroke-[#ff3040]")}>
            <path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3.3 5 6.8 5c2 0 3.4 1.1 5.2 3 1.8-1.9 3.2-3 5.2-3 3.5 0 5.6 3.6 4.3 6.8C19.5 16.4 12 21 12 21z" />
          </svg>
        </button>
        <svg viewBox="0 0 24 24" className={icon} aria-hidden>
          <path d="M20.5 11.5a8.5 8.5 0 1 1-3.6-6.9L21 3.5l-1.1 4.1a8.4 8.4 0 0 1 .6 3.9z" />
        </svg>
        <svg viewBox="0 0 24 24" className={icon} aria-hidden>
          <path d="M22 3 9.2 10.3M22 3l-6.5 18-3.3-8.3L3 9.5z" />
        </svg>
        <span className="ml-auto text-xs text-muted">{position}</span>
        <button aria-label="Salvar" onClick={() => setSaved((v) => !v)}>
          <svg viewBox="0 0 24 24" className={cn(icon, saved && "fill-ink")}>
            <path d="M19 21l-7-5-7 5V3h14z" />
          </svg>
        </button>
      </div>
      <p className="mt-3 text-sm leading-snug">
        <b className="font-semibold">{handle}</b> {post.title}
      </p>
    </footer>
  );
}
