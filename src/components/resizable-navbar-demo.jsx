import React, { useState, useEffect } from "react";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "./ui/resizable-navbar";
import { useNavigate } from "react-router-dom";

export default function NavbarDemo() {
  const navItems = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Doctors", link: "/doctors" },
    { name: "Contact", link: "/contact" },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const navigate = useNavigate();

  useEffect(() => {
    const visited = localStorage.getItem("visited");
    if (!visited) localStorage.setItem("visited", "true");
  }, []);

  return (
    <div className="relative w-full">
      <Navbar>
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} />
          <div className="flex items-center gap-4">
            {!isLoggedIn && (
              <>
                <NavbarButton variant="primary" onClick={() => navigate("/sign-up")}>
                  Sign Up
                </NavbarButton>
                <NavbarButton variant="secondary" onClick={() => navigate("/sign-in")}>
                  Sign In
                </NavbarButton>
              </>
            )}
            {isLoggedIn && (
              <NavbarButton variant="primary" onClick={() => navigate("/appointment")}>
                Book Appointment
              </NavbarButton>
            )}
          </div>
        </NavBody>
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu isOpen={isMobileMenuOpen}>
            {navItems.map((item, idx) => (
              <a
                key={idx}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-200 hover:text-cyan-400"
              >
                {item.name}
              </a>
            ))}

            {!isLoggedIn && (
              <>
                <NavbarButton
                  variant="primary"
                  className="w-full mt-4"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigate("/sign-up");
                  }}
                >
                  Sign Up
                </NavbarButton>
                <NavbarButton
                  variant="secondary"
                  className="w-full mt-2"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigate("/sign-in");
                  }}
                >
                  Sign In
                </NavbarButton>
              </>
            )}

            {isLoggedIn && (
              <NavbarButton
                variant="primary"
                className="w-full mt-4"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  navigate("/appointment");
                }}
              >
                Book Appointment
              </NavbarButton>
            )}
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </div>
  );
}
