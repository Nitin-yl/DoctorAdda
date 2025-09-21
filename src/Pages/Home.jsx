import { motion } from "framer-motion";
import DoctorsImage from "../../public/images/doctor.png";
import { NavLink } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-[#0d1117] px-4 pt-12 pb-20 md:pt-16 md:pb-28 lg:pt-15 lg:pb-32">
      <h1 className="relative z-10 mx-auto max-w-4xl text-center text-3xl font-extrabold text-slate-200 md:text-5xl lg:text-6xl">
        {"Ab Hospital Mein Lambi Line Nahi, Seedha Doctor Se Appointment."
          .split(" ")
          .map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{
                duration: 0.3,
                delay: index * 0.1,
                ease: "easeInOut",
              }}
              className="mr-2 inline-block"
            >
              {word}
            </motion.span>
          ))}
      </h1>
      <br />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="relative z-10 mx-auto max-w-xl py-6 text-center text-lg font-normal text-neutral-400 md:text-xl"
      >
        Aims mein aapka swagat hai. Yahan aap humare expert doctors ki
        availability live check kar sakte hain aur ghar baithe aasaani se
        appointment book kar sakte hain.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="mt-10 flex justify-center"
      >
        <img
          src={DoctorsImage}
          alt="Doctors"
          className="rounded-2xl shadow-lg max-w-3xl w-full"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="relative z-10 mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <NavLink to="/appointment" >
          <button className="w-55 transform rounded-lg bg-cyan-400 px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-500">
          Book an Appointment
        </button>
        </NavLink>
        <NavLink to="/doctors" >
          <button className="w-48 transform rounded-lg border border-gray-600 bg-transparent px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-gray-800">
          Meet Our Doctors
        </button>
        </NavLink>
      </motion.div>
    </div>
  );
}
