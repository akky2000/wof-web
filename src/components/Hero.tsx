// import { motion } from "framer-motion";
// import { Button } from "./ui/button";
// import { Sparkles } from "lucide-react";
// import heroPets from "@/assets/imagee.png";

// const Hero = () => {
//   return (
//     <section className="relative min-h-screen bg-[#FF6B3D] overflow-hidden pt-20 ">
//       {/* Decorative Elements - Stars/Sparkles */}
//       <motion.div
//         initial={{ opacity: 0, scale: 0 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ delay: 0.2, duration: 0.5 }}
//         className="absolute top-32 right-[15%] text-white"
//       >
//         <Sparkles className="w-10 h-10" />
//       </motion.div>
      
//       <motion.div
//         initial={{ opacity: 0, scale: 0 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ delay: 0.4, duration: 0.5 }}
//         className="absolute top-[45%] right-[20%] text-white"
//       >
//         <Sparkles className="w-8 h-8" />
//       </motion.div>

//       <motion.div
//         initial={{ opacity: 0, scale: 0 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ delay: 0.6, duration: 0.5 }}
//         className="absolute bottom-[30%] right-[35%] text-white"
//       >
//         <Sparkles className="w-6 h-6" />
//       </motion.div>

//       <motion.div
//         initial={{ opacity: 0, scale: 0 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ delay: 0.3, duration: 0.5 }}
//         className="absolute top-[25%] left-[5%] text-white"
//       >
//         <Sparkles className="w-7 h-7" />
//       </motion.div>

//       <div className="container mx-auto  px-4 py-20">
//         <div className="grid lg:grid-cols-2 gap-12 items-center">
//           {/* Left Content */}
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-left space-y-6 text-2xl"
//           >
//             {/* Purple Badge */}
//         <div className="flex justify-center">
//   {/* Purple Badge */}
//   <motion.div
//     initial={{ opacity: 0, y: -20 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ delay: 0.3, duration: 0.5 }}
    
//     className="inline-block -mb-10 bg-[#D4A5FF] px-8 py-2 rounded-full text-sm font-semibold text-[#FF6B3D] shadow-lg"
//   >
//     10+ Years of Trusted Care
//   </motion.div>
// </div>

//             <motion.h1
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.4, duration: 0.8 }}
//               className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight"
//             >
//               Making Tails 
//             </motion.h1>

//              <motion.h1
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.4, duration: 0.8 }}
//               className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight"
//             >
//                Wag & Coats 
//             </motion.h1>

//              <motion.h1
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.4, duration: 0.8 }}
//               className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight"
//             >
//              Shine!
//             </motion.h1>


//             {/* Blue Button
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.5, duration: 0.8 }}
//             >
//               <Button
//                 size="lg"
//                 className="bg-[#4169E1] text-white hover:bg-[#4169E1]/90 shadow-lg font-semibold text-sm px-6 py-2 rounded-full h-auto"
//               >
//                 Emergency Services Available
//               </Button>
//             </motion.div> */}


//             <div className="flex justify-center">
//   {/* Blue Button */}
//   <motion.div
//     initial={{ opacity: 0, y: 20 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ delay: 0.5, duration: 0.8 }}
//     className="-mt-28"
//   >
//     <Button
//       size="lg"
//       className="bg-[#4169E1] text-white hover:bg-[#4169E1]/90 shadow-lg font-semibold text-sm px-2 py-2 rounded-full h-auto"
//     >
//       Emergency Services Available
//     </Button>
//   </motion.div>
// </div>


          //   {/* Yellow Badge */}
          //   <div className="flex justify-start">
          //   <motion.div
          //     initial={{ opacity: 0, y: 20 }}
          //     animate={{ opacity: 1, y: 0 }}
          //     transition={{ delay: 0.6, duration: 0.8 }}
          //     className="inline-block bg-[#FFD93D] -mt-12 px-2 py-4 rounded-full text-sm font-semibold text-[#FF6B3D] shadow-lg"
          //   >
          //     Love. Care. Groom.
          //   </motion.div>
          // </div>




//             <motion.p
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.7, duration: 0.8 }}
//               className="text-base md:text-lg text-white max-w-md mt-32 "
//             >
//               Professional pet grooming that keeps your furry friends clean, happy, and healthy.
//             </motion.p>

//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.8, duration: 0.8 }}
//             >
//               {/* <Button
//                 size="lg"
//                 className="bg-white text-[#FF6B3D] hover:bg-white/90 shadow-xl font-bold text-base px-8 py-6 rounded-full"
//               >
//                 Book a grooming now
//               </Button> */}

//               <Button
//   size="lg"
//   className="
//     bg-white 
//     text-[#FF6B3D] 
//     hover:bg-white 
//     active:bg-[#4169E1] 
   
//     shadow-xl 
//     font-bold 
//     text-base 
//     px-8 
//     py-6 
//     rounded-full
//     mt-16
    
//   "
// >
//   Book a grooming now
// </Button>
//             </motion.div>
//           </motion.div>

//           {/* Right Image */}
//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="relative"
//           >
//             <img
//               src={heroPets}
//               alt="Happy pets illustration"
//               className=" w-[120%] h-auto drop-shadow-2xl scale-110 md:scale-125 object-cover transition-transform duration-500  "
//             />
    

//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Sparkles } from "lucide-react";
import heroPets from "@/assets/imagee.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-[#FF6B3D] overflow-hidden rounded-b-[100px] flex items-center mt-10 ">
      {/* Decorative Sparkles */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="absolute top-32 right-[15%] text-white"
      >
        <Sparkles className="w-10 h-10" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="absolute top-[45%] right-[20%] text-white"
      >
        <Sparkles className="w-8 h-8" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="absolute bottom-[30%] right-[35%] text-white"
      >
        <Sparkles className="w-6 h-6" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="absolute top-[25%] left-[5%] text-white"
      >
        <Sparkles className="w-7 h-7" />
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-4 pt-10 md:pt-20 pb-0">
        <div className="grid lg:grid-cols-2 gap-12 items-end">
          {/* Left Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative text-left space-y-6 text-2xl flex flex-col justify-start md:justify-center"
          >
          {/* Purple Badge */}
        <div className="flex justify-center">
  {/* Purple Badge */}
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.5 }}
    
    className="inline-block -mb-10 bg-[#D4A5FF] px-8 py-2 rounded-full text-sm font-semibold text-[#FF6B3D] shadow-lg"
  >
    10+ Years of Trusted Care
  </motion.div>
</div>


            {/* Headings */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight"
            >
              Making Tails
            </motion.h1>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight"
            >
              Wag & Coats
            </motion.h1>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight"
            >
              Shine!
            </motion.h1>

                       <div className="flex justify-center">
  {/* Blue Button */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5, duration: 0.8 }}
    className="-mt-28"
  >
    <Button
      size="lg"
      className="bg-[#4169E1] text-white hover:bg-[#4169E1]/90 shadow-lg font-semibold text-sm px-2 py-2 rounded-full h-auto"
    >
      Emergency Services Available
    </Button>
  </motion.div>
</div>

              {/* Yellow Badge */}
            <div className="flex justify-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="inline-block bg-[#FFD93D] -mt-12 px-2 py-4 rounded-full text-sm font-semibold text-[#FF6B3D] shadow-lg"
            >
              Love. Care. Groom.
            </motion.div>
          </div>

            {/* Paragraph + Button (bottom aligned) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="mt-10 flex flex-col items-start gap-5"
            >
              <p className="text-base md:text-lg text-white max-w-md leading-relaxed">
                Professional pet grooming that keeps your furry friends clean,
                happy, and healthy.
              </p>

              <Button
                size="lg"
                className="bg-white text-[#FF6B3D] hover:bg-white/90 shadow-xl font-bold text-base px-8 py-6 rounded-full"
              >
                Book a grooming now
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Image (bottom aligned) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center items-end"
          >
            <img
              src={heroPets}
              alt="Happy pets illustration"
              className="w-[90%] md:w-[100%] max-w-[650px] h-auto drop-shadow-2xl object-contain md:translate-y-6"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;