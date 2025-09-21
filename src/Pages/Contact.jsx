import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-[#0d1117] to-[#0b0f13] px-6 py-28 md:py-36">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-extrabold text-slate-200"
        >
          Contact <span className="text-cyan-400">Us</span>
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mx-auto mt-4 h-1 w-32 bg-cyan-400 rounded-full"
        ></motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8 text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto"
        >
          Have questions or suggestions? We’re here to help 24/7.  
          Reach out through the form below or connect with us directly.
        </motion.p>

        <div className="mt-20 grid gap-12 md:grid-cols-2">
          <motion.form
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative backdrop-blur-lg bg-white/5 border border-cyan-400/20 rounded-2xl shadow-lg p-10 text-left transition hover:border-cyan-400/40"
          >
            <div className="mb-6">
              <label className="block text-slate-200 font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full rounded-lg bg-[#0d1117]/70 border border-[#30363d] px-4 py-3 text-slate-200 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition"
              />
            </div>
            <div className="mb-6">
              <label className="block text-slate-200 font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-lg bg-[#0d1117]/70 border border-[#30363d] px-4 py-3 text-slate-200 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition"
              />
            </div>
            <div className="mb-6">
              <label className="block text-slate-200 font-medium mb-2">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Write your message"
                className="w-full rounded-lg bg-[#0d1117]/70 border border-[#30363d] px-4 py-3 text-slate-200 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-cyan-400 px-6 py-3 text-[#0d1117] font-semibold tracking-wide transition hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/30"
            >
              Send Message
            </button>
          </motion.form>

          <div className="flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="backdrop-blur-lg bg-white/5 border border-cyan-400/20 rounded-2xl shadow-lg p-8 text-left hover:border-cyan-400/40"
            >
              <h3 className="text-2xl font-semibold text-slate-100 mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-medium text-cyan-400">Address</h4>
                  <p className="text-neutral-400">123 AIMS Plaza, Delhi, India</p>
                </div>
                <div>
                  <h4 className="text-lg font-medium text-cyan-400">Phone</h4>
                  <p className="text-neutral-400">+91 98765 43210</p>
                </div>
                <div>
                  <h4 className="text-lg font-medium text-cyan-400">Email</h4>
                  <p className="text-neutral-400">support@aims.com</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="backdrop-blur-lg bg-white/5 border border-cyan-400/20 rounded-2xl shadow-lg p-8 text-left hover:border-cyan-400/40"
            >
              <h3 className="text-2xl font-semibold text-slate-100 mb-6">
                Quick Help
              </h3>
              <p className="text-neutral-400 mb-4">
                Our team is available online 24/7 to assist you.  
                You can also check our <span className="text-cyan-400 font-medium cursor-pointer hover:underline">FAQs</span> or <span className="text-cyan-400 font-medium cursor-pointer hover:underline">Help Center</span> for immediate guidance.
              </p>
              <button className="mt-2 rounded-lg bg-cyan-400 px-6 py-3 text-[#0d1117] font-semibold tracking-wide transition hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/30">
                Book an Appointment
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
