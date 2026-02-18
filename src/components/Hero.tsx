import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import businessmanImg from "@/assets/businessman.png";
import gridPattern from "@/assets/grid-pattern.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 overflow-hidden hero-gradient"
      style={{
        backgroundImage: `url(${gridPattern})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-4 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6">
              Building{" "}
              <span className="text-mrm-blue italic">Trust.</span>{" "}
              Delivering{" "}
              <span className="text-mrm-blue italic">Clarity.</span>
              <br />
              Driving{" "}
              <span className="text-mrm-blue italic">Growth.</span>
            </h1>

            <p className="text-mrm-gray text-base md:text-lg mb-8 leading-relaxed">
              We're a leading chartered accountancy and advisory firm delivering
              assurance, taxation, and business advisory services to organizations
              across industries.
            </p>

            {/* Our Services Button */}
            <div className="mb-12">
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-mrm-navy text-primary-foreground rounded-full font-medium hover:bg-mrm-navy-light transition-all duration-300 group shadow-lg hover:shadow-xl"
              >
                Our Services
                <span className="w-6 h-6 rounded-full bg-primary-foreground flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <ArrowRight className="w-4 h-4 text-mrm-navy" />
                </span>
              </Link>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <img
              src={businessmanImg}
              alt="Professional businessman"
              className="w-full max-w-md lg:max-w-lg xl:max-w-xl h-auto object-contain relative z-10"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
