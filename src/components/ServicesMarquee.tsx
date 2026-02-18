const services = [
  "Income Tax",
  "Domestic & Int. Tax",
  "Risk Advisory",
  "Valuation",
  "Audit",
  "Compliance",
  "IFRS",
  "GST",
];

const ServicesMarquee = () => {
  return (
    <section className="blue-bar-gradient py-5 overflow-hidden">
      <div className="animate-marquee flex whitespace-nowrap">
        {[...services, ...services].map((service, index) => (
          <span key={index} className="scroll-text mx-8">
            {service}.
          </span>
        ))}
      </div>
    </section>
  );
};

export default ServicesMarquee;
