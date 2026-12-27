import Image from "next/image";

export function Phone({ shot, alt, caption }: { shot: string; alt: string; caption?: string }) {
  return (
    <figure className="phone">
      <Image src={`/shots/${shot}.webp`} alt={alt} width={780} height={1688} sizes="(max-width: 640px) 70vw, 280px" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
