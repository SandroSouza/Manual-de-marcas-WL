"use client";

import { SafeImage as Image } from "@/components/ui/SafeImage";
import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/useInView";
import { readableOn } from "@/lib/color";
import { useBrand } from "@/providers/BrandProvider";
import type { Post, TextPost, VideoPost } from "@/types/brand";

interface PostMediaProps {
  post: Post;
  /** Versão miniatura (card da página inicial). */
  compact?: boolean;
  /** Versão ampliada (visualizador): carrega a imagem em alta resolução. */
  large?: boolean;
}

/** Desenha um post conforme o tipo: imagem, vídeo em loop ou texto na identidade. */
export function PostMedia({ post, compact = false, large = false }: PostMediaProps) {
  switch (post.kind) {
    case "image":
      return (
        <Image
          src={post.src}
          alt={post.title}
          fill
          sizes={large ? "(max-width: 760px) 100vw, 1080px" : compact ? "150px" : "(max-width: 760px) 33vw, 420px"}
          quality={large ? 90 : 75}
          className="object-cover"
        />
      );
    case "video":
      return <LoopVideo post={post} />;
    case "text":
      return <TextTile post={post} compact={compact} />;
  }
}

/** Vídeo sem som que só toca enquanto está visível. */
function LoopVideo({ post }: { post: VideoPost }) {
  const [wrapper, inView] = useInView<HTMLDivElement>({ rootMargin: "200px" });
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (inView) el.play().catch(() => {});
    else el.pause();
  }, [inView]);

  return (
    <div ref={wrapper} className="absolute inset-0">
      <video
        ref={video}
        src={post.src}
        poster={post.poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={post.title}
        className="size-full object-cover"
      />
    </div>
  );
}

function TextTile({ post, compact }: { post: TextPost; compact: boolean }) {
  const { handle, logo, typography } = useBrand();
  const titleFont = typography.fonts[0];
  const color = readableOn(post.background);

  return (
    <div
      className="@container absolute inset-0 flex flex-col justify-between p-[7%]"
      style={{ background: post.background, color }}
    >
      {!compact && (
        <div className="flex items-center justify-between text-[4.2cqw] opacity-80">
          <Image src={logo.symbol} alt="" width={40} height={46} className="h-auto w-[11cqw]" />
          <span>@{handle}</span>
        </div>
      )}
      <div className={compact ? "mt-auto" : ""}>
        <div
          className="text-[12cqw] leading-[1.02] text-balance [overflow-wrap:break-word]"
          style={{ fontFamily: titleFont.family, fontWeight: titleFont.weights.at(-1) }}
        >
          {post.title}
        </div>
        {!compact && (
          <div className="mt-2 max-w-[90%] text-[5cqw] leading-snug" style={{ fontFamily: "var(--font-nomina)" }}>
            {post.subtitle}
          </div>
        )}
      </div>
    </div>
  );
}
