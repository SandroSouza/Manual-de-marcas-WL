import type { Hex } from "@/types/brand";

const channels = (hex: Hex): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};

/** Luminância percebida (0 a 1). */
export const luminance = (hex: Hex): number => {
  const [r, g, b] = channels(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};

/** Cor de texto legível sobre o fundo informado. */
export const readableOn = (hex: Hex): Hex => (luminance(hex) > 0.6 ? "#0F0F0F" : "#FFFFFF");

export const toRgb = (hex: Hex): string => channels(hex).join(", ");

export const isVeryLight = (hex: Hex): boolean => luminance(hex) > 0.9;
