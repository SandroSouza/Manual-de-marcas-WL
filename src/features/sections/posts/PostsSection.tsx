"use client";

import { useCallback, useState } from "react";

import { InfoBlock } from "@/components/ui/InfoBlock";
import { DisplayTitle } from "@/components/ui/DisplayTitle";
import { useBrand } from "@/providers/BrandProvider";
import { PostMedia } from "./PostMedia";
import { PostViewer } from "./PostViewer";

const FEED_SIZE = 6;

export default function PostsSection() {
  const { posts } = useBrand();
  // O feed é exibido como no Instagram: o primeiro post fica embaixo à direita.
  const feed = posts.items.slice(0, FEED_SIZE).reverse();
  const [viewing, setViewing] = useState<number | null>(null);
  const closeViewer = useCallback(() => setViewing(null), [setViewing]);

  return (
    <>
      <InfoBlock label="Sobre os posts">{posts.about}</InfoBlock>

      <div className="surface mt-3 grid grid-cols-3 gap-1 overflow-hidden p-1">
        {feed.map((post, i) => (
          <button
            key={post.title}
            onClick={() => setViewing(i)}
            aria-label={`Abrir post: ${post.title}`}
            className="group relative aspect-[4/5] overflow-hidden first:rounded-tl-[20px] nth-3:rounded-tr-[20px] nth-last-3:rounded-bl-[20px] last:rounded-br-[20px]"
          >
            <PostMedia post={post} />
            <span className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
          </button>
        ))}
      </div>

      <PostViewer posts={feed} index={viewing} onChange={setViewing} onClose={closeViewer} />

      <InfoBlock label="Formatos">Tamanhos padrão para cada tipo de publicação.</InfoBlock>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {posts.formats.map((f) => (
          <div key={f.name} className="surface flex min-h-[380px] flex-col items-start justify-between p-6 md:p-8">
            <div
              className="flex items-center justify-center self-center rounded-[10px] border-[1.5px] border-dashed border-accent bg-bg text-[13px] font-medium text-accent"
              style={{
                width: f.ratio[0] * 1.6,
                height: f.ratio[1] * 1.6,
                boxShadow: f.multiple
                  ? "12px 12px 0 -2px #fff,12px 12px 0 0 color-mix(in srgb,var(--color-accent) 33%,transparent),24px 24px 0 -2px #fff,24px 24px 0 0 color-mix(in srgb,var(--color-accent) 20%,transparent)"
                  : undefined,
              }}
            >
              {f.size.split(" · ")[0]}
            </div>
            <div>
              <DisplayTitle className="text-[40px]">{f.name}</DisplayTitle>
              <p className="mt-1 text-[15px] text-muted">{f.size} px</p>
            </div>
          </div>
        ))}
      </div>

      <InfoBlock label="Regras">O que todo post da marca precisa seguir.</InfoBlock>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {posts.rules.map((rule, i) => (
          <div key={rule} className="surface flex items-start gap-5 p-6 md:p-8">
            <b className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm text-white">
              {String(i + 1).padStart(2, "0")}
            </b>
            <p className="text-base font-medium leading-snug md:text-lg">{rule}</p>
          </div>
        ))}
      </div>
    </>
  );
}
