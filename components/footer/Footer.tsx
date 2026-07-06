"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#111111] text-white">

      {/* Background Glow */}
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#C89B3C]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="grid gap-14 lg:grid-cols-4">

          {/* Brand */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link href="/">
              <h2 className="text-4xl font-semibold transition hover:text-[#C89B3C]">
                Golden Glow
              </h2>
            </Link>

            <p className="mt-6 leading-8 text-gray-400">
              Luxury Hair & Beauty Salon dedicated to creating elegant
              transformations through premium services and exceptional care.
            </p>

            <Link
              href="/booking"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#C89B3C] px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#B8860B]"
            >
              Book Appointment
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          {/* Quick Links */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: .1 }}
          >
            <h3 className="mb-8 text-xl font-semibold">
              Explore
            </h3>

            <div className="flex flex-col gap-5 text-gray-400">

              <a href="#home" className="transition hover:text-[#C89B3C]">Home</a>
              <a href="#about" className="transition hover:text-[#C89B3C]">About</a>
              <a href="#services" className="transition hover:text-[#C89B3C]">Services</a>
              <a href="#gallery" className="transition hover:text-[#C89B3C]">Gallery</a>
              <a href="#testimonials" className="transition hover:text-[#C89B3C]">Testimonials</a>
              <a href="#contact" className="transition hover:text-[#C89B3C]">Contact</a>

            </div>
          </motion.div>

          {/* Contact */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: .2 }}
          >
            <h3 className="mb-8 text-xl font-semibold">
              Contact
            </h3>

            <div className="space-y-6 text-gray-400">

              <a
                href="https://maps.google.com/?q=Makati+City,+Metro+Manila"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 transition hover:text-[#C89B3C]"
              >
                <MapPin className="mt-1 text-[#C89B3C]" size={20} />
                <span>Makati City, Metro Manila</span>
              </a>

              <a
                href="tel:+639123456789"
                className="flex items-start gap-4 transition hover:text-[#C89B3C]"
              >
                <Phone className="mt-1 text-[#C89B3C]" size={20} />
                <span>+63 912 345 6789</span>
              </a>

              <a
                href="mailto:hello@goldenglow.ph"
                className="flex items-start gap-4 transition hover:text-[#C89B3C]"
              >
                <Mail className="mt-1 text-[#C89B3C]" size={20} />
                <span>hello@goldenglow.ph</span>
              </a>

            </div>
          </motion.div>

          {/* Hours */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: .3 }}
          >
            <h3 className="mb-8 text-xl font-semibold">
              Opening Hours
            </h3>

            <div className="space-y-5 text-gray-400">

              <div>
                <p className="font-medium text-white">
                  Monday – Friday
                </p>
                <p>9:00 AM – 8:00 PM</p>
              </div>

              <div>
                <p className="font-medium text-white">
                  Saturday – Sunday
                </p>
                <p>10:00 AM – 7:00 PM</p>
              </div>

            </div>

          </motion.div>

        </div>

      </div>

      <div className="relative border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-gray-500 md:flex-row lg:px-8">

          <p>
            © 2026 Golden Glow Salon. All rights reserved.
          </p>

          <p>
            Designed & Developed by{" "}
            <span className="font-semibold text-[#C89B3C]">
              RM Digital
            </span>
          </p>

        </div>

      </div>

    </footer>
  );
}