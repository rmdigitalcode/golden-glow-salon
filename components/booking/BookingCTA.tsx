"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CalendarDays, Phone } from "lucide-react";

export default function BookingCTA() {
  return (
    <section className="relative overflow-hidden bg-[#C89B3C] py-28">

      {/* Background Glow */}
      <div className="absolute -top-32 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
      <div className="absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>

      <div className="relative mx-auto max-w-5xl px-6 text-center">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
        >

          <p className="uppercase tracking-[5px] text-white/80">
            BOOK YOUR VISIT
          </p>

          <h2 className="mt-6 text-5xl font-light leading-tight text-white">
            Your Next Beauty
            <br />
            Experience Starts Here
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/90">
            Whether you're preparing for a special occasion or simply
            treating yourself, our beauty experts are ready to create
            your perfect look.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">

            <Link
  href="/booking"
  className="flex items-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-[#C89B3C] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
>

  <CalendarDays size={20} />

  Book Appointment

</Link>

            <button className="flex items-center gap-3 rounded-full border border-white px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#C89B3C]">

              <Phone size={20} />

              Call Now

            </button>

          </div>

        </motion.div>

      </div>

    </section>
  );
}