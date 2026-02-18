import { motion } from "framer-motion";
import darkTextureImg from "@/assets/dark-texture.png";
import magendraImg from "@/assets/magendra-singh.png";
import ratikImg from "@/assets/ratik-jain.png";
import { Linkedin } from "lucide-react";

const teamMembers = [
  {
    name: "Magendra Singh",
    role: "Managing Partner at MRM & Company",
    description:
      "Distinguished Chartered Accountant with 20+ years of proven expertise in big-ticket project financing, debt syndication, and superior financial structuring. Specializes in delivering results for high-value transactions ranging from ₹50 Crores to ₹500+ Crores, acting as a strategic partner to growth-oriented businesses.",
    image: magendraImg,
    linkedin: "https://www.linkedin.com/in/magendra-singh-0608643a/?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  },
  {
    name: "Ratik Jain",
    role: "FCA, B.COM (Direct Tax, International Taxation Head)",
    description:
      "With more than 8 years of experience working with MNCs in the field of direct and international taxation, Ratik has advised and supported various clients on complex tax issues dealing with withholding taxes, double tax avoidance treaties, and corporate restructuring. He has gained expertise in project office audit, inbound/outbound investments.",
    image: ratikImg,
    linkedin: "https://www.linkedin.com/in/ratik-jain-64b79b84?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  },
];

const Team = () => {
  return (
    <section
      id="team"
      className="relative py-20 md:py-28 bg-background"
    >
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
            Meet Our <span className="text-mrm-blue">Expert Team</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            MRM & Company are committed to establishing and nurturing long-term
            relationships that illustrate our experience and aptitude of years to
            assist our clients to accomplish real attainment.
          </p>
        </motion.div>

        {/* Team Members */}
        <div className="space-y-12 md:space-y-16">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative rounded-[2.5rem] overflow-hidden shadow-2xl ${
                index % 2 === 0 ? "bg-mrm-navy" : "bg-mrm-navy"
              }`}
              style={{
                backgroundImage: index % 2 === 0 ? `url(${darkTextureImg})` : `url(${darkTextureImg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Navy overlay */}
              <div className="absolute inset-0 bg-mrm-navy opacity-95" />

              <div
                className={`relative z-10 grid md:grid-cols-2 gap-8 md:gap-12 items-center p-8 md:p-12 ${
                  index % 2 === 1 ? "md:grid-flow-dense" : ""
                }`}
              >
                {/* Image */}
                <div
                  className={`${
                    index % 2 === 1 ? "md:col-start-2" : ""
                  } flex justify-center`}
                >
                  <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-3xl overflow-hidden border-8 border-white shadow-xl">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`${
                    index % 2 === 1 ? "md:col-start-1 md:row-start-1" : ""
                  } text-white`}
                >
                  <h3 className="text-3xl md:text-4xl font-serif mb-2">
                    {member.name}
                  </h3>
                  <p className="text-sm md:text-base text-white/80 mb-6">
                    {member.role}
                  </p>
                  <p className="text-sm md:text-base leading-relaxed text-white/90 mb-6">
                    {member.description}
                  </p>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white text-mrm-navy px-6 py-3 rounded-full font-medium hover:bg-mrm-blue hover:text-white transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <Linkedin className="w-5 h-5" />
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
