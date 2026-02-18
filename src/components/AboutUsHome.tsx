import { motion } from "framer-motion";
import aboutTeamImg from "@/assets/about-team.png";
import darkTextureImg from "@/assets/dark-texture.png";

const AboutUsHome = () => {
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
          className="relative rounded-[2.5rem] overflow-hidden shadow-2xl"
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
      </div>
    </section>
  );
};

export default AboutUsHome;
