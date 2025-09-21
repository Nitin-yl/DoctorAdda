import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="w-full bg-[#0d1117] px-6 py-28 md:py-36">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-extrabold text-slate-200"
        >
          About <span className="text-cyan-400">Aims</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8 text-lg md:text-xl leading-relaxed text-neutral-400 max-w-4xl mx-auto"
        >
          Aims ek modern healthcare solution hai jo aapko hospital ki bheed se
          bachata hai aur healthcare ko <span className="text-cyan-400">fast,
          easy aur accessible</span> banata hai. Hum technology ke zariye doctors
          aur patients ke beech seamless connection banate hain.
        </motion.p>

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {[
            {
              title: "Easy Booking",
              desc: "Simple aur fast interface ke zariye aap bina kisi dikkat ke instant appointment book kar sakte ho.",
            },
            {
              title: "Trusted Doctors",
              desc: "Sirf verified aur experienced doctors, jo best healthcare service provide karte hain.",
            },
            {
              title: "Time Saving",
              desc: "Hospital ki line mein wait karne ki zarurat nahi, ab direct doctor ke paas pohonchiye.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.3 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-[#161b22] p-8 shadow-lg border border-[#30363d] min-h-[260px] flex flex-col justify-center 
                         transform transition-all duration-300 hover:scale-105 hover:shadow-blue-500/20 hover:border-cyan-700"
            >
              <h3 className="text-2xl font-semibold text-slate-100 mb-3">
                {item.title}
              </h3>
              <p className="text-base text-neutral-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid gap-10 md:grid-cols-2 text-left">
          {[
            {
              title: "Our Mission",
              desc: "Sabhi logon ko healthcare ke liye ek reliable aur quick digital solution provide karna, jahan patient aur doctor dono ke liye process simple aur transparent ho.",
            },
            {
              title: "Our Vision",
              desc: "Ek aisi healthcare system banana jahan har patient bina tension ke apne doctor se connect ho sake, aur hospital experience hassle-free ban jaye.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-[#161b22] p-10 border border-[#30363d] shadow-md 
                         transform transition-all duration-300 hover:scale-105 hover:shadow-blue-500/20 hover:border-cyan-700"
            >
              <h3 className="text-2xl font-bold text-slate-100 mb-4">{item.title}</h3>
              <p className="text-neutral-400 text-lg leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {[
            { number: "500+", label: "Appointments Daily" },
            { number: "200+", label: "Verified Doctors" },
            { number: "50+", label: "Hospitals Partnered" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-center bg-[#161b22] p-8 rounded-2xl border border-[#30363d] shadow-md 
                         transform transition-all duration-300 hover:scale-110 hover:shadow-blue-500/20 hover:border-cyan-700/40"
            >
              <h4 className="text-4xl font-extrabold text-cyan-400 mb-2">
                {stat.number}
              </h4>
              <p className="text-neutral-400 text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
