

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import servicePawdicure from "@/assets/service-pawdicure.png";
import serviceSpa from "@/assets/service-spa.png";
import serviceHaircut from "@/assets/service-haircut.png";
import serviceTreatment from "@/assets/service-treatment.png";
import pet1 from "@/assets/pet-1.jpg";
import pet2 from "@/assets/pet-2.jpg";
import pet3 from "@/assets/pet-3.jpg";
import pet4 from "@/assets/pet-4.jpg";
import pet5 from "@/assets/pet-5.jpg";
import pet6 from "@/assets/pet-6.jpg";
import pet7 from "@/assets/pet-7.jpg";
import pet8 from "@/assets/pet-8.jpg";
import pet9 from "@/assets/pet-9.jpg";

const services = [
  { icon: servicePawdicure, title: "Pawdicure", delay: 0.1 },
  { icon: serviceSpa, title: "Spa baths", delay: 0.2 },
  { icon: serviceHaircut, title: "Haircut of choice", delay: 0.3 },
  { icon: serviceTreatment, title: "Flea & Tick Treatment", delay: 0.4 },
];

const pets = [
  { image: pet1, size: "lg", position: "top-0 left-1", color: "pink", delay: 0.1 },
  { image: pet2, size: "xl", position: "top-0 left-1/4", color: "yellow", delay: 0.2 },
  { image: pet3, size: "md", position: "top-0  right-4", color: "blue", delay: 0.3 },
  { image: pet4, size: "xl", position: "top-1/4 left-1/2 -translate-x-1/2", color: "peach", delay: 0.4 },
  { image: pet5, size: "lg", position: "top-1/4 right-16", color: "pink", delay: 0.5 },
  { image: pet6, size: "xl", position: "bottom-0 right-8", color: "yellow", delay: 0.6 },
  { image: pet7, size: "lg", position: "bottom-44 left-1/3", color: "peach", delay: 0.7 },
  { image: pet8, size: "md", position: "bottom-1/2 left-2", color: "blue", delay: 0.8 },
  { image: pet9, size: "lg", position: "bottom-0 right-1/8", color: "pink", delay: 0.9 },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const getSizeClasses = (size: string) => {
    switch (size) {
      case "xl":
        return "w-56 h-56";
      case "lg":
        return "w-44 h-44";
      case "md":
        return "w-36 h-36";
      default:
        return "w-40 h-40";
    }
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case "pink":
        return "bg-[hsl(var(--card-pink))]";
      case "blue":
        return "bg-[hsl(var(--card-blue))]";
      case "yellow":
        return "bg-[hsl(var(--card-yellow))]";
      case "peach":
        return "bg-[hsl(var(--card-peach))]";
      default:
        return "bg-secondary";
    }
  };

  return (
    <section id="services" className="py-20 bg-background overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Our Grooming Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Whether your furry friend needs a quick clean-up or a full spa day, we've got the perfect package to keep them looking — and feeling — their best.
          </motion.p>
        </motion.div>

        {/* Service Icons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.9 }}
              transition={{ 
                duration: 0.6, 
                delay: service.delay,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.05,
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="flex flex-col items-center text-center space-y-4 group cursor-pointer"
            >
              <motion.div 
                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
                className="w-32 h-32 flex items-center justify-center relative"
              >
                <motion.div
                  className="absolute inset-0 bg-primary/10 rounded-full scale-0 group-hover:scale-110 transition-transform duration-300"
                />
                <img
                  src={service.icon}
                  alt={service.title}
                  className="w-full h-full object-contain relative z-10"
                />
              </motion.div>
              <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* Pet Gallery */}
        <div className="relative h-[600px] md:h-[800px] max-w-5xl mx-auto">
          {pets.map((pet, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              animate={
                isInView 
                  ? { 
                      opacity: 1, 
                      scale: 1, 
                      rotate: 0,
                      y: [0, -10, 0]
                    } 
                  : { opacity: 0, scale: 0.5, rotate: -10 }
              }
              transition={{ 
                duration: 0.7, 
                delay: pet.delay,
                type: "spring",
                stiffness: 80,
                y: {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: pet.delay + 1
                }
              }}
              whileHover={{ 
                scale: 1.15, 
                zIndex: 10,
                rotate: 5,
                transition: { duration: 0.3 }
              }}
              className={`absolute ${pet.position} ${getSizeClasses(pet.size)} ${getColorClasses(
                pet.color
              )} rounded-full overflow-hidden shadow-2xl cursor-pointer transition-shadow hover:shadow-3xl`}
            >
              <img
                src={pet.image}
                alt="Cute pet"
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}

          {/* Decorative Elements - Sparkles */}
          <motion.div
            initial={{ opacity: 0, rotate: 0, scale: 0 }}
            animate={isInView ? { 
              opacity: [0, 1, 1, 0.7], 
              rotate: [0, 45, 45, 90],
              scale: [0, 1.2, 1, 1]
            } : { opacity: 0, rotate: 0, scale: 0 }}
            transition={{ 
              duration: 1.5, 
              delay: 0.5,
              repeat: Infinity,
              repeatDelay: 3
            }}
            className="absolute top-[5%] left-[8%]"
          >
            <div className="relative w-4 h-4">
              <div className="absolute inset-0 bg-primary w-1 h-4 left-1/2 -translate-x-1/2" />
              <div className="absolute inset-0 bg-primary w-4 h-1 top-1/2 -translate-y-1/2" />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, rotate: 0, scale: 0 }}
            animate={isInView ? { 
              opacity: [0, 1, 1, 0.7], 
              rotate: [0, 45, 45, 90],
              scale: [0, 1.2, 1, 1]
            } : { opacity: 0, rotate: 0, scale: 0 }}
            transition={{ 
              duration: 1.5, 
              delay: 1.2,
              repeat: Infinity,
              repeatDelay: 3
            }}
            className="absolute top-[40%] right-[12%]"
          >
            <div className="relative w-3 h-3">
              <div className="absolute inset-0 bg-primary w-0.5 h-3 left-1/2 -translate-x-1/2" />
              <div className="absolute inset-0 bg-primary w-3 h-0.5 top-1/2 -translate-y-1/2" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, rotate: 0, scale: 0 }}
            animate={isInView ? { 
              opacity: [0, 1, 1, 0.7], 
              rotate: [0, 45, 45, 90],
              scale: [0, 1.2, 1, 1]
            } : { opacity: 0, rotate: 0, scale: 0 }}
            transition={{ 
              duration: 1.5, 
              delay: 1.8,
              repeat: Infinity,
              repeatDelay: 3
            }}
            className="absolute bottom-[35%] left-[10%]"
          >
            <div className="relative w-3 h-3">
              <div className="absolute inset-0 bg-primary w-0.5 h-3 left-1/2 -translate-x-1/2" />
              <div className="absolute inset-0 bg-primary w-3 h-0.5 top-1/2 -translate-y-1/2" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, rotate: 0, scale: 0 }}
            animate={isInView ? { 
              opacity: [0, 1, 1, 0.7], 
              rotate: [0, 45, 45, 90],
              scale: [0, 1.2, 1, 1]
            } : { opacity: 0, rotate: 0, scale: 0 }}
            transition={{ 
              duration: 1.5, 
              delay: 2.4,
              repeat: Infinity,
              repeatDelay: 3
            }}
            className="absolute bottom-[15%] right-[8%]"
          >
            <div className="relative w-4 h-4">
              <div className="absolute inset-0 bg-primary w-1 h-4 left-1/2 -translate-x-1/2" />
              <div className="absolute inset-0 bg-primary w-4 h-1 top-1/2 -translate-y-1/2" />
            </div>
          </motion.div>

          {/* Circle decorations with pulse animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { 
              opacity: [0, 1, 1],
              scale: [0, 1.3, 1]
            } : { opacity: 0, scale: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="absolute top-[60%] left-[5%]"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-3 h-3 border-2 border-primary rounded-full"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { 
              opacity: [0, 1, 1],
              scale: [0, 1.3, 1]
            } : { opacity: 0, scale: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="absolute top-[20%] right-[18%]"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="w-4 h-4 border-2 border-primary rounded-full"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { 
              opacity: [0, 1, 1],
              scale: [0, 1.3, 1]
            } : { opacity: 0, scale: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="absolute bottom-[8%] left-[3%]"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="w-2 h-2 border-2 border-primary rounded-full"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { 
              opacity: [0, 1, 1],
              scale: [0, 1.3, 1]
            } : { opacity: 0, scale: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="absolute bottom-[45%] right-[5%]"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="w-2 h-2 border-2 border-primary rounded-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;