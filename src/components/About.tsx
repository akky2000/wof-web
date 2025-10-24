import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import aboutImage from "@/assets/about-grooming.jpg";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Zoom toggle for image
  const [zoom, setZoom] = useState(false);

  // Animated counter logic
  const [years, setYears] = useState(0);
  const [pets, setPets] = useState(0);
  const [satisfaction, setSatisfaction] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000; // 2 seconds
      const startTime = performance.now();

      const animate = (time: number) => {
        const progress = Math.min((time - startTime) / duration, 1);
        setYears(Math.floor(progress * 10)); // 10+
        setPets(Math.floor(progress * 5000)); // 5000+
        setSatisfaction(Math.floor(progress * 100)); // 100%
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }
  }, [isInView]);

  return (
    <section id="about" className="py-24 bg-background overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-12 text-center"
        >
          About us
        </motion.h1>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: -60 }}
            animate={isInView ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0, x: -60 }}
            transition={{ duration: 0.8 }}
            className={`relative rounded-3xl overflow-hidden shadow-2xl cursor-pointer transform transition-transform duration-700 ${
              zoom ? "scale-110" : "scale-100"
            }`}
            onClick={() => setZoom(!zoom)}
          >
            <motion.img
              src={aboutImage}
              alt="Pet grooming service"
              className="w-full h-auto object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            />
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 0.3 }}
              className="absolute inset-0 bg-black transition-opacity"
            ></motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-4xl md:text-5xl font-bold text-foreground leading-tight"
            >
              Clean Pets, Happy Hearts.{" "}
              <span className="text-primary">Guaranteed.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              Welcome to Woof of India, where we believe every pet deserves to
              look and feel their absolute best. Our passionate team of
              certified groomers specializes in providing premium grooming
              services tailored to your pet's unique needs. From adorable puppies
              to distinguished senior pets, we handle every furry friend with the
              utmost care and affection.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              Our comprehensive grooming services include luxurious baths with
              hypoallergenic shampoos, breed-specific haircuts and styling, nail
              trimming and pawdicures, ear cleaning, teeth brushing, and
              rejuvenating spa treatments. We use only premium, pet-safe products
              and gentle techniques to ensure your pet's grooming experience is
              stress-free and enjoyable.
            </motion.p>

            {/* Counters */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-3 gap-6 pt-8"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="text-center transition-transform"
              >
                <div className="text-4xl font-bold text-primary">
                  {years}+
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  Years Experience
                </div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="text-center transition-transform"
              >
                <div className="text-4xl font-bold text-primary">
                  {pets}+
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  Happy Pets
                </div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="text-center transition-transform"
              >
                <div className="text-4xl font-bold text-primary">
                  {satisfaction}%
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  Satisfaction
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
