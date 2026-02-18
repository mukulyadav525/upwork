import { motion } from "framer-motion";
import aboutTeamImg from "@/assets/about-team.png";
import analyticsImg from "@/assets/analytics-dashboard.png";
import darkTextureImg from "@/assets/dark-texture.png";

const AboutUs = () => {
  return (
    <section id="about" className="relative py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">
            Who We Are?
          </h2>
        </motion.div>

        {/* About Us Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2.5rem] overflow-hidden shadow-2xl mb-12 md:mb-16"
          style={{
            backgroundImage: `url(${darkTextureImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Navy overlay */}
          <div className="absolute inset-0 bg-mrm-navy opacity-95" />

          <div className="relative z-10 grid md:grid-cols-2 gap-8 md:gap-12 items-center p-8 md:p-12">
            {/* Content */}
            <div className="text-white">
              <h3 className="text-3xl md:text-4xl font-serif mb-6">About Us</h3>
              <div className="space-y-4 text-sm md:text-base leading-relaxed text-white/90">
                <p>
                  MRM & Company (Chartered Accountants) is an Auditing,
                  Consulting and Accounting firm with a well-established network of
                  experts across India and having offices at Jaipur and Mumbai. MRM
                  is a perfect blend of experience and young professionals. With our
                  extensive experience, we deliver a wide range of professional
                  services in the areas of Assurance, Advisory & Accounting to reputed
                  companies from various industries across the globe.
                </p>
                <p>
                  As a registered firm with ICAI, we uphold the highest standards of
                  quality and compliance. Our dedicated workforce of employees is
                  passionate about excellence and relentlessly pursues your success. Till
                  date, we have serviced clients across 20 countries by leveraging our
                  network.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="flex justify-center md:justify-end">
              <div className="relative w-full max-w-md rounded-3xl overflow-hidden border-8 border-white shadow-xl">
                <img
                  src={aboutTeamImg}
                  alt="Team collaboration"
                  className="w-full h-[300px] md:h-[350px] object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Our Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative rounded-[2.5rem] overflow-hidden shadow-2xl mb-12 md:mb-16"
          style={{
            backgroundImage: `url(${darkTextureImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Navy overlay */}
          <div className="absolute inset-0 bg-mrm-navy opacity-95" />

          <div className="relative z-10 grid md:grid-cols-2 gap-8 md:gap-12 items-center p-8 md:p-12">
            {/* Image - appears first on mobile, second on desktop */}
            <div className="flex justify-center md:justify-start order-1 md:order-1">
              <div className="relative w-full max-w-md rounded-3xl overflow-hidden border-8 border-white shadow-xl">
                <img
                  src={analyticsImg}
                  alt="Analytics dashboard"
                  className="w-full h-[300px] md:h-[350px] object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div className="text-white order-2 md:order-2">
              <h3 className="text-3xl md:text-4xl font-serif mb-4">Our Mission</h3>
              <p className="text-lg md:text-xl italic mb-6 text-white/90">
                "Change is the only constant!"
              </p>
              <div className="space-y-4 text-sm md:text-base leading-relaxed text-white/90">
                <p>
                  The velocity of change compels organizations to innovate and turn
                  risks into opportunities. We help clients adapt with strategies that
                  are both cost-efficient and future-focused.
                </p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Achieving greater economies with the system-in-place</li>
                  <li>Advising globally accepted leading practices</li>
                  <li>Designing client-specific business solutions</li>
                </ul>
                <p>
                  With diverse expertise, our team is committed to untangling
                  complexities while helping clients grow, optimize, and achieve
                  lasting results.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Our Commitment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <h3 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
            Our <span className="text-mrm-blue">Commitment</span>
          </h3>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            With the diverse experience our team brings on board, we are dedicated to
            unraveling complexities and helping clients grow, optimize, lasting results.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
