"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
 return (
  <section
    id="home"
    className="bg-[#FAF8F4] pt-32"
  >
      <div className="mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center gap-20 px-6 lg:flex-row">

        {/* LEFT CONTENT */}

        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex rounded-full bg-[#F6E8C8] px-5 py-2 text-sm font-medium text-[#B8860B]">
            ✨ Luxury Hair & Beauty Salon
          </span>

          <h1 className="mt-8 text-5xl font-light leading-[1.1] text-[#1E1E1E] sm:text-6xl lg:text-7xl">
            Reveal Your
            <br />

            <span className="font-semibold text-[#C89B3C]">
              Golden Glow
            </span>

            <br />

            With Confidence
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-600">
            Experience premium salon services crafted to enhance your
            natural beauty. From stunning hairstyles to relaxing beauty
            treatments, every visit is designed to leave you glowing.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <Link
            href="/booking"
            className="rounded-full bg-[#C89B3C] px-8 py-4 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
            Book Appointment
            </Link>

            <a
            href="#services"
  className="rounded-full border border-[#C89B3C] px-8 py-4 font-medium text-[#C89B3C] transition-all duration-300 hover:bg-[#C89B3C] hover:text-white"
>
  Explore Services
</a>

          </div>

          <div className="mt-14 flex flex-wrap gap-12">

            <div>
              <h2 className="text-3xl font-bold text-[#1E1E1E]">
                2K+
              </h2>

              <p className="mt-2 text-gray-500">
                Happy Clients
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1E1E1E]">
                8+
              </h2>

              <p className="mt-2 text-gray-500">
                Years Experience
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1E1E1E]">
                4.9★
              </h2>

              <p className="mt-2 text-gray-500">
                Google Rating
              </p>
            </div>

          </div>

        </motion.div>

        {/* RIGHT IMAGE */}

        <motion.div
          className="flex flex-1 justify-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >

          <div className="overflow-hidden rounded-[40px] shadow-2xl">

            <Image
              src="/images/hero.jpg"
              alt="Golden Glow Salon"
              width={650}
              height={800}
              priority
              className="h-[620px] w-full max-w-[520px] object-cover transition duration-700 hover:scale-105"
            />

          </div>

        </motion.div>

      </div>
    </section>
  );
}