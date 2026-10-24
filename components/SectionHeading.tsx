import { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  children,
  align = "left",
}: {
  eyebrow: string;
  children: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <header className={`section-heading section-heading--${align}`}>
      <p className="eyebrow">
        <span />
        {eyebrow}
      </p>
      <h2>{children}</h2>
    </header>
  );
}
