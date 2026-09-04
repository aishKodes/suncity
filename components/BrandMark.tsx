import Image from "next/image";

export function BrandMark({ priority = false }: { priority?: boolean }) {
  return (
    <span className="brand-mark">
      <Image
        src="/images/originals/branding/logo.png"
        alt="Hotel The Suncity"
        width={300}
        height={137}
        priority={priority}
        sizes="150px"
      />
    </span>
  );
}
