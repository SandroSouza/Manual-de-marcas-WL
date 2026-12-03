import Image, { type ImageProps } from "next/image";

/**
 * next/image quebra a página inteira quando o endereço vem vazio.
 * Como os manuais são preenchidos pelo painel, um campo de imagem pode estar vazio:
 * nesse caso não desenha nada.
 */
export function SafeImage({ src, ...props }: ImageProps) {
  if (!src) return null;
  return <Image src={src} {...props} />;
}
