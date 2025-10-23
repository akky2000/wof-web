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

import { Facebook, Twitter, Instagram } from "lucide-react";
import footerDog from "@/assets/footer-dog.png";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="contact" className="bg-primary text-primary-foreground py-16 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold italic">woof of india.</h3>
            <div>
              <h4 className="font-semibold mb-2">Social Media</h4>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                >
                  <Twitter size={20} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                >
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-bold text-lg mb-4">SHOP</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-accent transition-colors">Products</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Overview</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Releases</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-lg mb-4">COMPANY</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="hover:text-accent transition-colors text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-accent transition-colors text-left"
                >
                  Contact
                </button>
              </li>
              <li><a href="#" className="hover:text-accent transition-colors">News</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Support</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">CONTACT</h4>
            <ul className="space-y-2">
              <li>
                <a href="mailto:WoofofIndia@Contact.Com" className="hover:text-accent transition-colors">
                  WoofofIndia@Contact.Com
                </a>
              </li>
              <li>
                <a href="tel:+012-345-6789" className="hover:text-accent transition-colors">
                  +91 95231 81953
                </a>
              </li>
              <li className="text-sm">
                9889 Lorem Ipsum Street,
                <br /> Dehradhu , U.K.,India
              </li>
            </ul>
          </div>
        </div>

        {/* Horizontal line with dog image */}
        <div className="relative">
          <div className="border-t border-primary-foreground/20"></div>
          <img
            src={footerDog}
            alt="Cute dog waving"
            className="absolute left-40 -top-36 w-40 h-auto"
          />
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-colors">Terms</a>
            <a href="#" className="hover:text-accent transition-colors">Privacy</a>
            <a href="#" className="hover:text-accent transition-colors">Cookies</a>
          </div>
          <div className="text-primary-foreground/80">
            © 2025 Woof of India. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

