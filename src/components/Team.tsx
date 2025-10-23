import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Dialog, DialogContent } from "./ui/dialog";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import team4 from "@/assets/team-4.jpg";

const teamMembers = [
  {
    image: team1,
    name: "Dr. Sarah Johnson",
    role: "Senior Pet Groomer",
    description: "With over 8 years of experience, Sarah specializes in breed-specific cuts and gentle handling techniques. She has a special talent for working with anxious pets.",
    delay: 0.1,
  },
  {
    image: team2,
    name: "Dr. Emily Chen",
    role: "Cat Grooming Specialist",
    description: "Emily is our go-to expert for feline grooming. Her patient approach and understanding of cat behavior make her a favorite among our cat-owning clients.",
    delay: 0.2,
  },
  {
    image: team3,
    name: "Dr. Lamar Friesen",
    role: "Specialist in Dermatology & Allergy Care",
    description: "Dr. Friesen brings veterinary expertise to our team, specializing in skin conditions and allergies. She ensures every pet receives medically-informed grooming care.",
    delay: 0.3,
  },
  {
    image: team4,
    name: "Dr. Jessica Martinez",
    role: "Small Pet Specialist",
    description: "Jessica has extensive experience grooming rabbits, guinea pigs, and other small pets. Her gentle touch and specialized knowledge ensure comfort for even the tiniest clients.",
    delay: 0.4,
  },
];

const Team = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedMember, setSelectedMember] = useState<typeof teamMembers[0] | null>(null);

  return (
    <section id="team" className="py-20 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h3 className="text-lg font-semibold text-muted-foreground mb-2">Our team</h3>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Meet The Hearts Behind The Care
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: member.delay }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedMember(member)}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-3xl shadow-lg mb-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="text-center space-y-1">
                <h3 className="text-xl font-bold text-primary">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Member Detail Dialog */}
      <Dialog open={!!selectedMember} onOpenChange={() => setSelectedMember(null)}>
        <DialogContent className="max-w-2xl">
          {selectedMember && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-3xl font-bold text-primary mb-2">
                    {selectedMember.name}
                  </h3>
                  <p className="text-lg text-muted-foreground">{selectedMember.role}</p>
                </div>
                <p className="text-foreground leading-relaxed">
                  {selectedMember.description}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Team;