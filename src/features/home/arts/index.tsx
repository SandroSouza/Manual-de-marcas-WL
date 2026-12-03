"use client";

import { SafeImage as Image } from "@/components/ui/SafeImage";
import { useBrand } from "@/providers/BrandProvider";
import { PostMedia } from "@/features/sections/posts/PostMedia";

/* Ilustrações dos cards da página inicial. Cada uma lê só o que precisa da marca. */

export function IntroArt() {
  const { client, logo } = useBrand();
  if (client && logo?.symbol)
    return <Image src={logo.symbol} alt="" width={240} height={240} className="h-auto w-[38%] max-w-[200px] object-contain" />;
  if (client)
    return (
      <svg viewBox="0 0 24 24" className="w-[30%] max-w-[140px] text-accent" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" /><path d="M4 5.5v16M8 7h8M8 11h6" />
      </svg>
    );
  return <span className="font-display text-[96px] font-semibold tracking-tight md:text-[120px]">WL</span>;
}

export function LogoArt() {
  const { logo } = useBrand();
  return (
    <Image
      src={logo.symbol}
      alt=""
      width={240}
      height={276}
      className="h-auto w-[42%] max-w-[240px] drop-shadow-[0_20px_30px_color-mix(in_srgb,var(--color-accent)_25%,transparent)]"
    />
  );
}

export function ColorsArt() {
  const { colors } = useBrand();
  const fan = [...colors.support, ...colors.primary].slice(-4);
  const center = (fan.length - 1) / 2;
  return (
    <div className="relative h-60 w-[200px] scale-80 md:scale-100">
      {fan.map((c, i) => (
        <div
          key={c.hex}
          className="absolute bottom-0 left-[70px] h-[220px] w-16 origin-[50%_88%] rounded-[32px] border-[6px] border-white shadow-[0_8px_24px_#0002]"
          style={{ background: c.hex, transform: `rotate(${(i - center) * 20}deg)` }}
        />
      ))}
    </div>
  );
}

export function TypographyArt() {
  const { typography } = useBrand();
  const title = typography.fonts[0];
  return (
    <span
      className="text-[18vw] leading-none [text-shadow:0_30px_30px_#0002] md:text-[110px]"
      style={{ fontFamily: title.family, fontWeight: title.weights.at(-1) }}
    >
      Aa Bb Cc
    </span>
  );
}

export function PostsArt() {
  const { posts } = useBrand();
  const offsets = ["translate-y-5", "", "translate-y-5"];
  return (
    <div className="flex gap-1 md:gap-1.5">
      {posts.items.slice(0, 3).map((post, i) => (
        <div
          key={post.title}
          className={`relative h-[30vw] w-[24vw] overflow-hidden rounded-[14px] shadow-[0_10px_30px_#0002] md:h-[150px] md:w-[120px] ${offsets[i]}`}
        >
          <PostMedia post={post} compact />
        </div>
      ))}
    </div>
  );
}

export function AssetsArt() {
  const icons = ["✦", "◐", "✎", "▲"];
  return (
    <div className="grid grid-cols-2 gap-3 [transform:rotateX(55deg)_rotateZ(-35deg)] md:gap-4">
      {icons.map((icon) => (
        <div
          key={icon}
          className="flex size-16 items-center justify-center rounded-[20px] border border-line bg-white text-2xl text-accent shadow-[0_18px_30px_color-mix(in_srgb,var(--color-accent)_20%,transparent)] md:size-[90px] md:text-[34px]"
        >
          {icon}
        </div>
      ))}
    </div>
  );
}
