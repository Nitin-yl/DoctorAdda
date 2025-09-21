import { FaInstagram, FaFacebookF, FaLinkedinIn, FaGoogle } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0d0f13] border-t border-gray-800 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1 */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Aims Hospital</h2>
          <p className="text-sm leading-relaxed mb-4">
            Providing quality healthcare with expert doctors, easy appointment
            booking, and 24/7 patient support.
          </p>

          <div className="flex  gap-4 mt-4">
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500">
              <FaInstagram size={20} />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
              <FaFacebookF size={20} />
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">
              <FaLinkedinIn size={20} />
            </a>
            <a href="https://www.google.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-500">
              <FaGoogle size={20} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-blue-500">Home</a></li>
            <li><a href="/about" className="hover:text-blue-500">About</a></li>
            <li><a href="/doctors" className="hover:text-blue-500">Doctors</a></li>
            <li><a href="/contact" className="hover:text-blue-500">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
          <p className="text-sm">123 Health Street, Delhi, India</p>
          <p className="text-sm">Email: support@aims.com</p>
          <p className="text-sm">Phone: +91 98765 43210</p>
        </div>
      </div>

      <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Aims Hospital. All rights reserved.
      </div>
    </footer>
  );
}
