import React from "react";
import { motion } from "framer-motion";

const vets = [
  {
    id: 1,
    name: "Dr. Lila Summers",
    gender: "Female",
    specialty: "Small Animal Wellness",
    description:
      "A compassionate veterinarian specializing in small animal wellness and preventive care. Loves making anxious pets feel safe and loved during every visit.",
    image: "https://i.ibb.co.com/zVyCvmmX/female-2.png",
  },
  {
    id: 2,
    name: "Dr. Mia Patel",
    gender: "Female",
    specialty: "Pet Nutrition & Rehabilitation",
    description:
      "Expert in pet nutrition and rehabilitation therapy. Her gentle touch and holistic approach help pets heal both inside and out.",
    image: "https://i.ibb.co.com/MkrsZPjN/female-1.png",
  },
  {
    id: 3,
    name: "Dr. Ethan Brooks",
    gender: "Male",
    specialty: "Veterinary Surgery",
    description:
      "A dedicated veterinary surgeon with a warm personality and years of hands-on experience. Passionate about giving every pet a second chance at a happy life.",
    image: "https://i.ibb.co.com/rKFgKM0z/male-1.png",
  },
];

const Experts = () => {
  return (
    <div>
      <div className="w-full h-24 bg-[#FAD4C0] flex items-center justify-center shadow-sm">
        <h1 className="text-3xl md:text-4xl font-bold text-[#4C3A32] text-center">
          Meet Our Experts
        </h1>
      </div>
      <div className="flex flex-wrap justify-center gap-20 py-20">
        {vets.map((vet) => (
          <motion.div
            key={vet.id}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-[350px] h-[400px] bg-primary rounded-2xl flex flex-col justify-center items-center gap-5 shadow-md"
          >
            <img
              src={vet.image}
              alt={vet.name}
              className="w-35 h-35 object-cover rounded-full shadow-md"
            />
            <h4 className="font-bold text-center text-base-200 text-2xl">
              {vet.name}
            </h4>
            <p className="w-[250px] text-center text-muted text-sm">
              {vet.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Experts;
