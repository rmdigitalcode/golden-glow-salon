"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-5">

        <motion.div
          animate={{
            maxWidth: isScrolled ? "1120px" : "1220px",
          }}
          transition={{ duration: 0.35 }}
          className="mx-auto"
        >

          <div
            className={`flex items-center justify-between rounded-full border px-7 py-4 transition-all duration-300 ${
              isScrolled
                ? "border-white/30 bg-white/80 shadow-2xl backdrop-blur-2xl"
                : "border-white/20 bg-white/55 backdrop-blur-xl"
            }`}
          >

            {/* Logo */}

            <Link
              href="/"
              className="font-heading text-3xl font-semibold tracking-wide text-[#1E1E1E]"
            >
              Golden Glow
            </Link>

            {/* Desktop Menu */}

            <nav className="hidden items-center gap-10 lg:flex">

              {navLinks.map((item) => (

                <a
                  key={item.name}
                  href={item.href}
                  className="relative text-[15px] font-medium text-gray-700 transition duration-300 hover:text-[#C89B3C]"
                >
                  {item.name}

                  <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-[#C89B3C] transition-all duration-300 hover:w-full"></span>

                </a>

              ))}

            </nav>

            {/* Desktop Button */}

            <Link
              href="/booking"
              className="hidden rounded-full bg-[#C89B3C] px-7 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:shadow-xl lg:block"
            >
              Book Now
            </Link>

            {/* Mobile */}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden"
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

          </div>

        </motion.div>

      </header>

      {/* Mobile Menu */}

      <AnimatePresence>

        {menuOpen && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#111111]/95 backdrop-blur-xl"
          >

            <div className="flex h-full flex-col items-center justify-center gap-10">

              {navLinks.map((item) => (

                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-4xl font-heading text-white transition hover:text-[#C89B3C]"
                >
                  {item.name}
                </a>

              ))}

              <Link
                href="/booking"
                onClick={() => setMenuOpen(false)}
                className="mt-6 rounded-full bg-[#C89B3C] px-10 py-4 text-white"
              >
                Book Appointment
              </Link>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </>
  );
}