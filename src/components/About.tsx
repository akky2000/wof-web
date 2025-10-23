import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import aboutImage from "@/assets/about-grooming.jpg";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-foreground mt-4">
            About us
          </h1>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
         
          
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl"
          >
             {/* <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            About us
          </h1> */}
            
            <img
              src={aboutImage}
              alt="Pet grooming service"
              className="w-full h-auto object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
           
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl md:text-5xl font-bold text-foreground leading-tight"
            >
              Clean Pets, Happy Hearts.{" "}
              <span className="text-primary">Guaranteed.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              Welcome to Woof of India, where we believe every pet deserves to look and feel their absolute best. Our passionate team of certified groomers specializes in providing premium grooming services tailored to your pet's unique needs. From adorable puppies to distinguished senior pets, we handle every furry friend with the utmost care and affection.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              Our comprehensive grooming services include luxurious baths with hypoallergenic shampoos, breed-specific haircuts and styling, nail trimming and pawdicures, ear cleaning, teeth brushing, and rejuvenating spa treatments. We use only premium, pet-safe products and gentle techniques to ensure your pet's grooming experience is stress-free and enjoyable. Whether it's a quick touch-up or a full makeover, your pet will leave our salon looking fabulous and feeling pampered.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-3 gap-6 pt-6"
            >
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">10+</div>
                <div className="text-sm text-muted-foreground mt-1">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">5000+</div>
                <div className="text-sm text-muted-foreground mt-1">Happy Pets</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground mt-1">Satisfaction</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
