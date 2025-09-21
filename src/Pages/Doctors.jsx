import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export const doctors = [
  {
    id: 1,
    name: "Dr. Aakash Mehra",
    specialty: "Neurologist",
    img: "https://plus.unsplash.com/premium_photo-1658506671316-0b293df7c72b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZG9jdG9yfGVufDB8fDB8fHww",
    rating: 4,
  },
  {
    id: 2,
    name: "Dr. Priya Sharma",
    specialty: "Gastroenterologist",
    img: "https://plus.unsplash.com/premium_photo-1661580574627-9211124e5c3f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZG9jdG9yfGVufDB8fDB8fHww",
    rating: 3,
  },
  {
    id: 3,
    name: "Dr. Rohan Verma",
    specialty: "Cardiologist",
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D",
    rating: 1,
  },
  {
    id: 4,
    name: "Dr. Neha Gupta",
    specialty: "Neurologist",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D",
    rating: 5,
  },
  {
    id: 5,
    name: "Dr. Sameer Joshi",
    specialty: "Gastroenterologist",
    img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D",
    rating: 4,
  },
  {
    id: 6,
    name: "Dr. Anjali Rao",
    specialty: "General Physician",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D",
    rating: 3,
  },
  {
    id: 7,
    name: "Dr. Arjun Singh",
    specialty: "Cardiologist",
    img: "https://plus.unsplash.com/premium_photo-1661764878654-3d0fc2eefcca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D",
    rating: 2,
  },
  {
    id: 8,
    name: "Dr. Kavita Patel",
    specialty: "Neurologist",
    img: "https://plus.unsplash.com/premium_photo-1681966907271-1e350ec3bb95?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D",
    rating: 1,
  },
  {
    id: 9,
    name: "Dr. Rajesh Kumar",
    specialty: "Gastroenterologist",
    img: "https://images.unsplash.com/photo-1609188076864-c35269136b09?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D",
    rating: 5,
  },
  {
    id: 10,
    name: "Dr. Sneha Iyer",
    specialty: "General Physician",
    img: "https://images.unsplash.com/photo-1643297654416-05795d62e39c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTF8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D",
    rating: 4,
  },
  {
    id: 11,
    name: "Dr. Manish Agarwal",
    specialty: "Cardiologist",
    img: "https://plus.unsplash.com/premium_photo-1723514536306-26fe5c4adeb7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D",
    rating: 5,
  },
  {
    id: 12,
    name: "Dr. Priyanka Desai",
    specialty: "Gynecologist",
    img: "https://plus.unsplash.com/premium_photo-1661757221486-183030ef8670?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzN8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D",
    rating: 3,
  },
  {
    id: 13,
    name: "Dr. Amit Trivedi",
    specialty: "Gastroenterologist",
    img: "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzZ8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D",
    rating: 4,
  },
  {
    id: 14,
    name: "Dr. Ritu Sharma",
    specialty: "General Physician",
    img: "https://plus.unsplash.com/premium_photo-1673953510158-174d4060db8b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODl8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D",
    rating: 5,
  },
  {
    id: 15,
    name: "Dr. Karan Malhotra",
    specialty: "Cardiologist",
    img: "https://images.unsplash.com/photo-1550831106-0994fe8abcfe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTl8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D",
    rating: 4,
  },
  {
    id: 16,
    name: "Dr. Meera Nair",
    specialty: "Gynecologist",
    img: "https://plus.unsplash.com/premium_photo-1702598520071-60c9b9fd0d49?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTAxfHxkb2N0b3J8ZW58MHx8MHx8fDA%3D",
    rating: 3,
  },
  {
    id: 17,
    name: "Dr. Akash Bansal",
    specialty: "Neurologist",
    img: "https://plus.unsplash.com/premium_photo-1661630723145-eeb48f1bde8b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTEzfHxkb2N0b3J8ZW58MHx8MHx8fDA%3D",
    rating: 2,
  },
  {
    id: 18,
    name: "Dr. Nidhi Kapoor",
    specialty: "Gastroenterologist",
    img: "https://images.unsplash.com/photo-1623854767648-e7bb8009f0db?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTI2fHxkb2N0b3J8ZW58MHx8MHx8fDA%3D",
    rating: 5,
  },
  {
    id: 19,
    name: "Dr. Vikas Singh",
    specialty: "Cardiologist",
    img: "https://images.unsplash.com/photo-1620928269189-dc4ee9d981c0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTI3fHxkb2N0b3J8ZW58MHx8MHx8fDA%3D",
    rating: 4,
  },
  {
    id: 20,
    name: "Dr. Shreya Joshi",
    specialty: "Gynecologist",
    img: "https://plus.unsplash.com/premium_photo-1661270443521-390dd7111b8e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTU3fHxkb2N0b3J8ZW58MHx8MHx8fDA%3D",
    rating: 4,
  },
];

const specialties = [
  "All",
  "Neurologist",
  "Gastroenterologist",
  "Cardiologist",
  "Gynecologist",
  "General Physician",
];

const sortOptions = [
  "Name (A-Z)",
  "Name (Z-A)",
  "Rating (High)",
  "Rating (Low)",
];

export default function Doctors() {
  const navigate = useNavigate();
  const [activeSpecialty, setActiveSpecialty] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("Name (A-Z)");
  const [currentPage, setCurrentPage] = useState(1);
  const [ratings, setRatings] = useState({});
  const doctorsPerPage = 6;

  let filteredDoctors =
    activeSpecialty === "All"
      ? doctors
      : doctors.filter((doc) => doc.specialty === activeSpecialty);

  filteredDoctors = filteredDoctors.filter((doc) =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (sortBy === "Name (A-Z)")
    filteredDoctors.sort((a, b) => a.name.localeCompare(b.name));
  else if (sortBy === "Name (Z-A)")
    filteredDoctors.sort((a, b) => b.name.localeCompare(a.name));
  else if (sortBy === "Rating (High)")
    filteredDoctors.sort(
      (a, b) => (ratings[b.id] || b.rating) - (ratings[a.id] || a.rating)
    );
  else if (sortBy === "Rating (Low)")
    filteredDoctors.sort(
      (a, b) => (ratings[a.id] || a.rating) - (ratings[b.id] || a.rating)
    );

  const totalPages = Math.ceil(filteredDoctors.length / doctorsPerPage);
  const startIndex = (currentPage - 1) * doctorsPerPage;
  const currentDoctors = filteredDoctors.slice(
    startIndex,
    startIndex + doctorsPerPage
  );

  return (
    <div className="w-full min-h-screen bg-[#0d1117] px-4 md:px-6 py-20 md:py-28 flex flex-col md:flex-row">
      <div className="w-full md:w-64 bg-[#161b22] p-6 rounded-2xl mb-6 md:mb-0 md:mr-10 flex-shrink-0 h-96 flex flex-col justify-start">
        <h2 className="text-2xl font-bold text-slate-200 mb-6 text-center md:text-left">
          Specialties
        </h2>
        <div className="flex flex-wrap md:flex-col gap-2 justify-center md:justify-start">
          {specialties.map((spec) => (
            <button
              key={spec}
              onClick={() => {
                setActiveSpecialty(spec);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 rounded-lg font-medium transition text-center md:text-left w-full ${
                activeSpecialty === spec
                  ? "bg-cyan-400 text-[#0d1117]"
                  : "bg-[#0d1117] text-slate-200 hover:bg-cyan-400/30"
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-200 mb-6 text-center md:text-left"
        >
          Our <span className="text-cyan-400">Doctors</span>
        </motion.h2>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          <input
            type="text"
            placeholder="Search doctor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-1/2 px-4 py-2 rounded-lg bg-[#161b22] text-slate-200 border border-cyan-400/30 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full sm:w-1/3 px-4 py-2 rounded-lg bg-[#161b22] text-slate-200 border border-cyan-400/30 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            {sortOptions.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <motion.div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {currentDoctors.map((doctor) => (
            <motion.div
              key={doctor.id}
              className="bg-[#161b22] rounded-2xl shadow-lg p-6 flex flex-col items-center text-center border border-cyan-400/20 transition hover:border-cyan-400/40 hover:scale-105"
            >
              <img
                src={doctor.img}
                alt={doctor.name}
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover mb-4 shadow-md ring-2 ring-cyan-400/40"
              />
              <h3 className="text-lg sm:text-xl font-semibold text-slate-200 mb-1">
                {doctor.name}
              </h3>
              <p className="text-cyan-400 font-medium mb-2">
                {doctor.specialty}
              </p>

              <div className="flex justify-center gap-1 my-3">
                {Array.from({ length: 5 }, (_, i) => (
                  <span
                    key={i}
                    onClick={() =>
                      setRatings((prev) => ({ ...prev, [doctor.id]: i + 1 }))
                    }
                    className={`cursor-pointer text-xl sm:text-2xl ${
                      i < (ratings[doctor.id] || doctor.rating)
                        ? "text-yellow-400"
                        : "text-slate-500"
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>

              <button
                onClick={() => navigate(`/doctors/${doctor.id}`)}
                className="mt-3 px-4 py-1 border border-cyan-400 text-cyan-400 rounded-full hover:bg-cyan-400 hover:text-[#0d1117] transition"
              >
                View Profile
              </button>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-lg bg-[#161b22] text-slate-200 hover:bg-cyan-400/30 disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-4 py-2 text-slate-200">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg bg-[#161b22] text-slate-200 hover:bg-cyan-400/30 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
