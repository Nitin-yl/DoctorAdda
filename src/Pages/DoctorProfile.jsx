import { useParams, useNavigate } from "react-router-dom";
import { doctors } from "./Doctors"; 
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

export default function DoctorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = doctors.find((doc) => doc.id === parseInt(id));

  if (!doctor)
    return <p className="text-white text-center mt-20">Doctor not found.</p>;
  const bio = `Dr. ${doctor.name.split(" ")[1]} is a highly experienced ${doctor.specialty} with over 10 years of clinical practice. Passionate about patient care and modern treatment techniques.`;
  const email = `contact.${doctor.name.split(" ")[1].toLowerCase()}@clinic.com`;
  const phone = "+1 234 567 8901";
  const location = "Sunshine Hospital, New York, USA";
  const socialLinks = {
    linkedin: "#",
    twitter: "#",
    facebook: "#",
  };
  const appointments = ["10:00 AM", "11:30 AM", "1:00 PM", "3:00 PM"];

  return (
    <div className="min-h-screen bg-[#0d1117] px-4 md:px-20 py-20 text-slate-200">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 px-4 py-2 bg-cyan-400 text-[#0d1117] rounded-lg hover:bg-cyan-300 transition"
      >
        ← Back
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-[#161b22] p-10 rounded-2xl shadow-lg"
      >
        <img
          src={doctor.img}
          alt={doctor.name}
          className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover ring-2 ring-cyan-400/40"
        />

        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-2">{doctor.name}</h2>
          <p className="text-cyan-400 text-xl font-medium mb-4">{doctor.specialty}</p>

          <div className="flex gap-1 mb-6">
            {Array.from({ length: 5 }, (_, i) => (
              <span
                key={i}
                className={`text-2xl ${i < doctor.rating ? "text-yellow-400" : "text-slate-500"}`}
              >
                ★
              </span>
            ))}
          </div>

          <p className="mb-4">{bio}</p>

          <div className="mb-4">
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Phone:</strong> {phone}</p>
            <p><strong>Location:</strong> {location}</p>
          </div>

          <div className="flex gap-4 mb-6">
            {Object.entries(socialLinks).map(([key, link]) => (
              <a
                key={key}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 transition"
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </a>
            ))}
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-2">Available Slots:</h3>
            <div className="flex flex-wrap gap-2">
              {appointments.map((slot) => (
                <button
                  key={slot}
                  className="px-4 py-1 bg-[#0d1117] border border-cyan-400 text-cyan-400 rounded-lg hover:bg-cyan-400 hover:text-[#0d1117] transition"
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <NavLink to="/appointment" >
            <button className="mt-4 px-6 py-2 bg-cyan-400 text-[#0d1117] rounded-lg hover:bg-cyan-300 transition">
            Book Appointment
          </button>
          </NavLink>
        </div>
      </motion.div>
    </div>
  );
}
