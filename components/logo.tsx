import Image from "next/image";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <a href="#top" className={`logo ${inverted ? "text-white" : "text-ink"}`} aria-label="Quilka Stories home">
      <Image
        className="logo-mark"
        src="/images/quilka-logo.png"
        alt=""
        width={52}
        height={52}
        priority={!inverted}
      />
      <span className="logo-wordmark">Quilka <span>Stories</span></span>
    </a>
  );
}
