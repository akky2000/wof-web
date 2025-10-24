// import { Facebook, Twitter, Instagram } from "lucide-react";
// import footerDog from "@/assets/footer-dog.png";

// const Footer = () => {
//   const scrollToSection = (id: string) => {
//     const element = document.getElementById(id);
//     if (element) {
//       element.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   return (
//     <footer id="contact" className="bg-primary text-primary-foreground py-16">
//       <div className="container mx-auto px-4">
//         <div className="grid md:grid-cols-4 gap-12 mb-12">
//           {/* Brand */}
//           <div className="space-y-4">
//             <h3 className="text-2xl font-bold italic">woof of india.</h3>
//             <div>
//               <h4 className="font-semibold mb-2">Social Media</h4>
//               <div className="flex gap-3">
//                 <a
//                   href="#"
//                   className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
//                 >
//                   <Facebook size={20} />
//                 </a>
//                 <a
//                   href="#"
//                   className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
//                 >
//                   <Twitter size={20} />
//                 </a>
//                 <a
//                   href="#"
//                   className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
//                 >
//                   <Instagram size={20} />
//                 </a>
//               </div>
//             </div>
//             <div className="pt-4">
//               <img src={footerDog} alt="Cute dog waving" className="w-full h-auto" />
//             </div>
//           </div>

//           {/* Shop */}
//           <div>
//             <h4 className="font-bold text-lg mb-4">SHOP</h4>
//             <ul className="space-y-2">
//               <li>
//                 <a href="#" className="hover:text-accent transition-colors">
//                   Products
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-accent transition-colors">
//                   Overview
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-accent transition-colors">
//                   Pricing
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-accent transition-colors">
//                   Releases
//                 </a>
//               </li>
//             </ul>
//           </div>

//           {/* Company */}
//           <div>
//             <h4 className="font-bold text-lg mb-4">COMPANY</h4>
//             <ul className="space-y-2">
//               <li>
//                 <button
//                   onClick={() => scrollToSection("about")}
//                   className="hover:text-accent transition-colors text-left"
//                 >
//                   About Us
//                 </button>
//               </li>
//               <li>
//                 <button
//                   onClick={() => scrollToSection("contact")}
//                   className="hover:text-accent transition-colors text-left"
//                 >
//                   Contact
//                 </button>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-accent transition-colors">
//                   News
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-accent transition-colors">
//                   Support
//                 </a>
//               </li>
//             </ul>
//           </div>

//           {/* Contact */}
//           <div>
//             <h4 className="font-bold text-lg mb-4">CONTACT</h4>
//             <ul className="space-y-2">
//               <li>
//                 <a
//                   href="mailto:WoofofIndia@Contact.Com"
//                   className="hover:text-accent transition-colors"
//                 >
//                   WoofofIndia@Contact.Com
//                 </a>
//               </li>
//               <li>
//                 <a href="tel:+012-345-6789" className="hover:text-accent transition-colors">
//                   +012-345-6789
//                 </a>
//               </li>
//               <li className="text-sm">
//                 9889 Lorem Ipsum Street,
//                 <br />
//                 Pellentesque, CA, USA
//               </li>
//             </ul>
//           </div>
//         </div>

//         {/* Bottom Bar */}
//         <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        
//           <div className="flex gap-6">
//             <a href="#" className="hover:text-accent transition-colors">
//               Terms
//             </a>
//             <a href="#" className="hover:text-accent transition-colors">
//               Privacy
//             </a>
//             <a href="#" className="hover:text-accent transition-colors">
//               Cookies
//             </a>
//           </div>
          
//           <div className="text-primary-foreground/80">
//             © 2025 Woof of India. All rights reserved.
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram } from "lucide-react";
import footerDog from "@/assets/footer-dog.png";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Animation variants for fade-in effect
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay },
    }),
  };

  return (
    <footer
      id="contact"
      className="bg-primary text-primary-foreground py-16 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="grid md:grid-cols-4 gap-12 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Brand */}
          <motion.div
            className="space-y-4"
            variants={fadeInUp}
            custom={0.1}
          >
            <motion.h3
              className="text-2xl font-bold italic"
              whileHover={{ scale: 1.05 }}
            >
              woof of india.
            </motion.h3>
            <div>
              <h4 className="font-semibold mb-2">Social Media</h4>
              <div className="flex gap-3">
                {[Facebook, Twitter, Instagram].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300"
                  >
                    <Icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Shop */}
          <motion.div variants={fadeInUp} custom={0.2}>
            <h4 className="font-bold text-lg mb-4">SHOP</h4>
            <ul className="space-y-2">
              {["Products", "Overview", "Pricing", "Releases"].map((item, i) => (
                <motion.li key={i} whileHover={{ x: 6 }}>
                  <a href="#" className="hover:text-accent transition-colors">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div variants={fadeInUp} custom={0.3}>
            <h4 className="font-bold text-lg mb-4">COMPANY</h4>
            <ul className="space-y-2">
              <motion.li whileHover={{ x: 6 }}>
                <button
                  onClick={() => scrollToSection("about")}
                  className="hover:text-accent transition-colors text-left"
                >
                  About Us
                </button>
              </motion.li>
              <motion.li whileHover={{ x: 6 }}>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-accent transition-colors text-left"
                >
                  Contact
                </button>
              </motion.li>
              <motion.li whileHover={{ x: 6 }}>
                <a href="#" className="hover:text-accent transition-colors">
                  News
                </a>
              </motion.li>
              <motion.li whileHover={{ x: 6 }}>
                <a href="#" className="hover:text-accent transition-colors">
                  Support
                </a>
              </motion.li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeInUp} custom={0.4}>
            <h4 className="font-bold text-lg mb-4">CONTACT</h4>
            <ul className="space-y-2">
              <motion.li whileHover={{ x: 6 }}>
                <a
                  href="mailto:WoofofIndia@Contact.Com"
                  className="hover:text-accent transition-colors"
                >
                  WoofofIndia@Contact.Com
                </a>
              </motion.li>
              <motion.li whileHover={{ x: 6 }}>
                <a
                  href="tel:+012-345-6789"
                  className="hover:text-accent transition-colors"
                >
                  +91 95231 81953
                </a>
              </motion.li>
              <motion.li
                className="text-sm"
                whileHover={{ x: 4 }}
              >
                9889 Lorem Ipsum Street,
                <br /> Dehradhu , U.K.,India
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Horizontal line with dog image */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="border-t border-primary-foreground/20"></div>
          <motion.img
            src={footerDog}
            alt="Cute dog waving"
            className="absolute left-40 -top-36 w-40 h-auto"
            animate={{ y: [0, -6, 0] }}
            transition={{
              repeat: Infinity,
              duration: 3,
              ease: "easeInOut",
            }}
          />
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="pt-12 flex flex-col md:flex-row justify-between items-center gap-4 text-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <div className="flex gap-6">
            {["Terms", "Privacy", "Cookies"].map((item, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.1, color: "#FF6B3D" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="hover:text-accent transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>
          <div className="text-primary-foreground/80">
            © 2025 Woof of India. All rights reserved.
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
