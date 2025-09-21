import { useState } from "react";
import { Calendar, Phone, Mail, User, FileText } from "lucide-react";

export default function Appointment() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    doctor: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      console.log("Appointment Data:", formData);
      alert("✅ Appointment request submitted! (Later connect to backend)");

      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        doctor: "",
        message: "",
      });

      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0d1117] flex items-center justify-center px-6 py-16">
      <div className="grid md:grid-cols-2 gap-10 bg-[#161b22] rounded-3xl shadow-2xl w-full max-w-6xl overflow-hidden">
        
        <div className="p-10">
          <h2 className="text-4xl font-bold text-cyan-400 mb-6">
            Book an Appointment
          </h2>
          <p className="text-cyan-300 mb-8">
            Fill out the form below to schedule your appointment with our specialist doctors.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <User className="absolute left-3 top-3 text-cyan-400" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 pl-10 rounded-lg bg-[#0d1117] text-cyan-300 border border-cyan-300/40 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400 outline-none hover:ring-2 hover:ring-cyan-400/50 transition"
                required
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-3 top-3 text-cyan-400" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 pl-10 rounded-lg bg-[#0d1117] text-cyan-300 border border-cyan-300/40 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400 outline-none hover:ring-2 hover:ring-cyan-400/50 transition"
                required
              />
            </div>

            <div className="relative">
              <Phone className="absolute left-3 top-3 text-cyan-400" />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 pl-10 rounded-lg bg-[#0d1117] text-cyan-300 border border-cyan-300/40 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400 outline-none hover:ring-2 hover:ring-cyan-400/50 transition"
                required
              />
            </div>

            <div className="relative">
              <Calendar className="absolute left-3 top-3 text-cyan-400" />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full p-3 pl-10 rounded-lg bg-[#0d1117] text-cyan-300 border border-cyan-300/40 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400 outline-none hover:ring-2 hover:ring-cyan-400/50 transition"
                required
              />
            </div>

            <select
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-[#0d1117] text-cyan-300 border border-cyan-300/40 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400 outline-none hover:ring-2 hover:ring-cyan-400/50 transition"
              required
            >
              <option value="">Select Doctor</option>
              <option value="Dr. Aakash Mehra">Dr. Aakash Mehra (Neurologist)</option>
              <option value="Dr. Riya Sharma">Dr. Riya Sharma (Cardiologist)</option>
              <option value="Dr. Amit Verma">Dr. Amit Verma (Orthopedic)</option>
            </select>

            <div className="relative">
              <FileText className="absolute left-3 top-3 text-cyan-400" />
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full p-3 pl-10 rounded-lg bg-[#0d1117] text-cyan-300 border border-cyan-300/40 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400 outline-none hover:ring-2 hover:ring-cyan-400/50 transition"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 rounded-lg bg-cyan-400 text-[#0d1117] font-semibold transition ${
                isSubmitting ? "bg-cyan-300 cursor-not-allowed" : "hover:bg-cyan-300"
              }`}
            >
              {isSubmitting ? "Submitting..." : "Submit Appointment"}
            </button>
          </form>
        </div>

        <div className="bg-cyan-400/10 flex flex-col items-center justify-center p-10">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4320/4320342.png"
            alt="Appointment Illustration"
            className="w-64 mb-6 drop-shadow-lg"
          />
          <h3 className="text-2xl font-bold text-cyan-400 mb-3">
            Your Health, Our Priority
          </h3>
          <p className="text-cyan-300 text-center">
            We ensure you get the best treatment from our experienced doctors.
            Book your appointment in a few clicks and get started on your health journey today.
          </p>
        </div>
      </div>
    </div>
  );
}
