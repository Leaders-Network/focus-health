export default function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children: string }) {
  return (
    <section className="page-intro">
      <div className="section-container page-intro-inner">
        <p className="eyebrow"><span />{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-intro-copy">{children}</p>
      </div>
    </section>
  );
}
