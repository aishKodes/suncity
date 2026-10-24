import Link from "next/link";

export type PolicySection = { heading: string; paragraphs: string[] };

export function PolicyPage({
  eyebrow,
  title,
  summary,
  sections,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  sections: PolicySection[];
}) {
  return (
    <main id="main-content" className="policy-page">
      <header className="policy-hero">
        <div className="container">
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>{title}</span>
          </nav>
          <p className="kicker kicker--light">
            <span />
            {eyebrow}
          </p>
          <h1>{title}</h1>
          <p>{summary}</p>
        </div>
      </header>
      <article className="container policy-body">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
        <p className="policy-contact">
          Questions? Contact{" "}
          <a href="mailto:reservationhotelsuncity@gmail.com">
            reservationhotelsuncity@gmail.com
          </a>{" "}
          or call <a href="tel:+919937829504">+91 99378 29504</a>.
        </p>
      </article>
    </main>
  );
}
