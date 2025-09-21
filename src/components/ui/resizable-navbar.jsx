import { cn } from "@/lib/utils";
import { IconMenu2, IconX } from "@tabler/icons-react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import React, { useRef, useState } from "react";

export const Navbar = ({ children, className }) => {
  const ref = useRef(null);
  const { scrollY } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => setVisible(latest > 50));

  return (
    <motion.div
      ref={ref}
      className={cn("sticky top-0 z-50 w-full bg-[#0d1117] backdrop-blur-md", className)}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child) ? React.cloneElement(child, { visible }) : child
      )}
    </motion.div>
  );
};

export const NavBody = ({ children, visible }) => (
  <motion.div
    animate={{
      backdropFilter: visible ? "blur(6px)" : "none",
      backgroundColor: visible ? "rgba(13,17,23,0.9)" : "transparent",
    }}
    transition={{ duration: 0.3 }}
    className="hidden lg:flex items-center justify-between max-w-7xl mx-auto px-6 py-2"
  >
    {children}
  </motion.div>
);

export const NavItems = ({ items }) => {
  const [hovered, setHovered] = useState(null);
  return (
    <div className="flex gap-6 text-gray-300 text-sm">
      {items.map((item, idx) => (
        <a
          key={idx}
          href={item.link}
          onMouseEnter={() => setHovered(idx)}
          onMouseLeave={() => setHovered(null)}
          className={`transition ${hovered === idx ? "text-cyan-400" : "hover:text-cyan-400"}`}
        >
          {item.name}
        </a>
      ))}
    </div>
  );
};


export const MobileNav = ({ children }) => (
  <div className="lg:hidden px-4 py-2">{children}</div>
);

export const MobileNavHeader = ({ children }) => (
  <div className="flex justify-between items-center">{children}</div>
);

export const MobileNavMenu = ({ children, isOpen }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="absolute top-14 left-0 w-full bg-[#161b22] p-6 flex flex-col gap-4"
      >
        {children}
      </motion.div>
    )}
  </AnimatePresence>
);

export const MobileNavToggle = ({ isOpen, onClick }) =>
  isOpen ? (
    <IconX className="text-white" onClick={onClick} />
  ) : (
    <IconMenu2 className="text-white" onClick={onClick} />
  );


export const NavbarLogo = () => (
  <a href="/" className="flex items-center gap-2 text-white font-bold text-lg">
    <img
      src="https://assets.aceternity.com/logo-dark.png"
      alt="logo"
      className="w-7 h-7"
    />
    DoctorAdda
  </a>
);

export const NavbarButton = ({ children, variant = "primary", className, ...props }) => {
  const base = "px-4 py-2 rounded-md text-sm font-semibold transition";
  const styles = {
    primary: "bg-cyan-500 hover:bg-cyan-600 text-white",
    secondary: "bg-transparent border border-gray-500 text-gray-300 hover:text-white",
  };
  return (
    <button className={cn(base, styles[variant], className)} {...props}>
      {children}
    </button>
  );
};


export default Navbar;
