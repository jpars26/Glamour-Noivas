const Faq = ({ items, title = "Dúvidas frequentes" }) => {
  if (!items?.length) return null;
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6" data-testid="faq">
      <h2 className="section-title text-center">{title}</h2>
      <div className="mt-8 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl text-midnight">
              {item.q}
              <span className="text-champagne transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-3 text-sm font-light text-midnight/75">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default Faq;
