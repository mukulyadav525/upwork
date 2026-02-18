import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const reasons = [
  {
    number: "01",
    title: "Quality",
    description:
      "We deliver excellence with every engagement, ensuring exceptional outcomes that exceed client expectations.",
  },
  {
    number: "02",
    title: "Experience",
    description:
      "We leverage decades of combined expertise to provide solutions that drive lasting success and growth.",
  },
  {
    number: "03",
    title: "Team",
    description:
      "Our collaborative professionals work closely with you, providing strategic guidance to deliver a meaningful impact.",
  },
  {
    number: "04",
    title: "Focus",
    description:
      "We provide tailored strategies for growth, using data-driven analysis to help your business thrive and stay ahead of the competition.",
  },
  {
    number: "05",
    title: "Expertise",
    description:
      "We provide specialized accounting and advisory expertise, delivering precise and strategic solutions to support your financial goals and growth.",
  },
  {
    number: "06",
    title: "Cost Efficient",
    description:
      "We deliver cost-effective solutions that maximize efficiency and productivity by streamlining processes and reducing waste.",
  },
  {
    number: "07",
    title: "Consistency",
    description:
      "We provide reliable results and cultivate long-term partnerships, building lasting value through a consistent, transparent approach.",
  },
  {
    number: "08",
    title: "Process Driven",
    description:
      "We implement structured methodologies and rigorous checks to ensure accuracy, consistency, and compliance for every client.",
  },
];

const WhyChooseUs = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardsPerView = 3;

  const nextSlide = () => {
    setActiveIndex((prev) => 
      prev + cardsPerView >= reasons.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setActiveIndex((prev) => 
      prev === 0 ? Math.max(0, reasons.length - cardsPerView) : prev - 1
    );
  };

  return (
    <section id="why-choose" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-4">
            Why Choose <span className="text-mrm-blue">MRM & Company?</span>
          </h2>
          <p className="text-mrm-gray max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            MRM & Company are committed to establishing and nurturing long-term
            relationships that illustrate our experience and aptitude of years to assist our
            clients to accomplish real attainment.
          </p>
        </motion.div>

        {/* Desktop Carousel */}
        <div className="hidden md:block relative">
          <div className="overflow-hidden">
            <motion.div
              animate={{ x: `-${activeIndex * (100 / cardsPerView)}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="flex gap-6 lg:gap-8"
            >
              {reasons.map((reason, index) => (
                <div
                  key={reason.number}
                  style={{ minWidth: `calc(${100 / cardsPerView}% - ${(cardsPerView - 1) * 1.5}rem / ${cardsPerView})` }}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (index % cardsPerView) * 0.1 }}
                    className="card-gradient rounded-3xl p-8 text-primary-foreground relative overflow-hidden group hover:shadow-navy transition-shadow duration-300 h-full"
                  >
                    <span className="text-5xl md:text-6xl font-serif text-primary-foreground/20 absolute top-6 left-8">
                      {reason.number}
                    </span>
                    <div className="mt-16">
                      <h3 className="text-2xl md:text-3xl font-serif mb-4 text-mrm-blue-light">
                        {reason.title}
                      </h3>
                      <p className="text-primary-foreground/70 text-sm leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Desktop Navigation Arrows */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              disabled={activeIndex === 0}
              className="w-12 h-12 rounded-full border border-mrm-navy flex items-center justify-center text-mrm-navy hover:bg-mrm-navy hover:text-primary-foreground transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              disabled={activeIndex + cardsPerView >= reasons.length}
              className="w-12 h-12 rounded-full border border-mrm-navy flex items-center justify-center text-mrm-navy hover:bg-mrm-navy hover:text-primary-foreground transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden relative">
          <div className="overflow-hidden">
            <motion.div
              animate={{ x: `-${activeIndex * 100}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="flex"
            >
              {reasons.map((reason) => (
                <div key={reason.number} className="min-w-full px-2">
                  <div className="card-gradient rounded-3xl p-8 text-primary-foreground relative overflow-hidden">
                    <span className="text-5xl font-serif text-primary-foreground/20 absolute top-6 left-8">
                      {reason.number}
                    </span>
                    <div className="mt-16">
                      <h3 className="text-2xl font-serif mb-4 text-mrm-blue-light">
                        {reason.title}
                      </h3>
                      <p className="text-primary-foreground/70 text-sm leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Mobile Navigation Arrows */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full border border-mrm-navy flex items-center justify-center text-mrm-navy hover:bg-mrm-navy hover:text-primary-foreground transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full border border-mrm-navy flex items-center justify-center text-mrm-navy hover:bg-mrm-navy hover:text-primary-foreground transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
