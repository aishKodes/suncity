import { JsonLd } from "@/components/JsonLd";

export type FAQ = { question: string; answer: string };

export function FAQSection({
  items,
  eyebrow = "Good to know",
  title = (
    <>
      A few useful
      <br />
      <em>answers.</em>
    </>
  ),
}: {
  items: FAQ[];
  eyebrow?: string;
  title?: React.ReactNode;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return (
    <section className="faq-section section section--cream">
      <JsonLd data={schema} />
      <div className="container faq-section__grid">
        <div>
          <p className="kicker">
            <span />
            {eyebrow}
          </p>
          <h2>{title}</h2>
        </div>
        <div className="faq-list">
          {items.map((item, index) => (
            <details key={item.question}>
              <summary>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.question}
                <i aria-hidden="true">+</i>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
