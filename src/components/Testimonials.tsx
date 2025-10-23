import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";

const testimonials = [
  {
    image: testimonial1,
    name: "Akash Kashyap",
    role: "Dog Dad to Rocky",
    quote: "woof of india is the only clinic where my dog walks in tail-wagging! The team genuinely cares — they treated Rocky like family. I wouldn't trust anyone else with his health.",
    bgColor: "bg-[hsl(var(--card-blue))]",
    delay: 0.1,
  },

  
  {
    image: testimonial2,
    name: "Priya S.",
    role: "Cat Mom to Whiskers",
    quote: "Amazing experience! The groomers are so patient and gentle. My cat used to hate grooming, but now she actually seems to enjoy it. Highly recommend!",
    bgColor: "bg-[hsl(var(--card-pink))]",
    delay: 0.3,
  },

];

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="py-20 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Our Testimonials
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: testimonial.delay }}
              whileHover={{ y: -10 }}
              className={`${testimonial.bgColor} rounded-3xl p-8 shadow-lg relative`}
            >
              <div className="absolute top-6 right-6">
                <Quote className="w-12 h-12 text-primary/30" />
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Decorative paw icon */}
                  <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-md">
                    <svg
                      className="w-6 h-6 text-primary"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2C10.34 2 9 3.34 9 5C9 6.66 10.34 8 12 8C13.66 8 15 6.66 15 5C15 3.34 13.66 2 12 2M7 7C5.34 7 4 8.34 4 10C4 11.66 5.34 13 7 13C8.66 13 10 11.66 10 10C10 8.34 8.66 7 7 7M17 7C15.34 7 14 8.34 14 10C14 11.66 15.34 13 17 13C18.66 13 20 11.66 20 10C20 8.34 18.66 7 17 7M12 10C9.79 10 8 11.79 8 14C8 16.21 9.79 18 12 18C14.21 18 16 16.21 16 14C16 11.79 14.21 10 12 10M5 13C3.34 13 2 14.34 2 16C2 17.66 3.34 19 5 19C6.66 19 8 17.66 8 16C8 14.34 6.66 13 5 13M19 13C17.34 13 16 14.34 16 16C16 17.66 17.34 19 19 19C20.66 19 22 17.66 22 16C22 14.34 20.66 13 19 13Z" />
                    </svg>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-xl text-foreground">{testimonial.name}</h3>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>

              <p className="text-foreground leading-relaxed italic">
                "{testimonial.quote}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
