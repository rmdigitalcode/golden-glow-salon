"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Sparkles,
  Clock,
  Phone,
  MapPin,
} from "lucide-react";

const services = [
  "Hair Styling",
  "Hair Coloring",
  "Hair Spa",
  "Facial Care",
  "Makeup",
  "Nail Care",
];

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F4] pt-32 pb-24">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          className="mb-20 text-center"
        >

          <div className="inline-flex rounded-full bg-[#F6E8C8] p-5">

            <CalendarDays
              size={34}
              className="text-[#C89B3C]"
            />

          </div>

          <h1 className="mt-8 text-5xl font-light text-[#1E1E1E] lg:text-6xl">
            Book Your
            <span className="font-semibold text-[#C89B3C]">
              {" "}Luxury Appointment
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Schedule your beauty session in just a few steps.
            We'll contact you shortly to confirm your appointment.
          </p>

        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">

          {/* FORM */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            className="rounded-[40px] border border-[#EFE8DB] bg-white p-10 shadow-2xl"
          >

            <form className="space-y-7">

              <div className="grid gap-6 md:grid-cols-2">

                <input
                  type="text"
                  placeholder="Full Name"
                  className="rounded-2xl border border-[#E7E0D3] bg-[#FAF8F4] p-4 outline-none transition focus:border-[#C89B3C]"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="rounded-2xl border border-[#E7E0D3] bg-[#FAF8F4] p-4 outline-none transition focus:border-[#C89B3C]"
                />

              </div>

              <div className="grid gap-6 md:grid-cols-2">

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="rounded-2xl border border-[#E7E0D3] bg-[#FAF8F4] p-4 outline-none transition focus:border-[#C89B3C]"
                />

                <select className="rounded-2xl border border-[#E7E0D3] bg-[#FAF8F4] p-4 outline-none transition focus:border-[#C89B3C]">

                  <option>Select Service</option>

                  {services.map((service) => (
                    <option key={service}>
                      {service}
                    </option>
                  ))}

                </select>

              </div>

              <div className="grid gap-6 md:grid-cols-2">

                <input
                  type="date"
                  className="rounded-2xl border border-[#E7E0D3] bg-[#FAF8F4] p-4 outline-none transition focus:border-[#C89B3C]"
                />

                <input
                  type="time"
                  className="rounded-2xl border border-[#E7E0D3] bg-[#FAF8F4] p-4 outline-none transition focus:border-[#C89B3C]"
                />

              </div>

              <textarea
                rows={6}
                placeholder="Additional Notes"
                className="w-full rounded-2xl border border-[#E7E0D3] bg-[#FAF8F4] p-5 outline-none transition focus:border-[#C89B3C]"
              />

              <button
                className="w-full rounded-full bg-[#C89B3C] py-5 text-lg font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#B8860B] hover:shadow-xl"
              >
                Confirm Appointment
              </button>

            </form>

          </motion.div>

          {/* RIGHT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            className="space-y-8"
          >

            <div className="rounded-[35px] bg-[#C89B3C] p-8 text-white shadow-xl">

              <Sparkles size={34} />

              <h2 className="mt-6 text-3xl font-semibold">
                Why Book With Us?
              </h2>

              <ul className="mt-6 space-y-4 text-white/90">

                <li>✓ Premium Beauty Specialists</li>
                <li>✓ Luxury Salon Experience</li>
                <li>✓ Certified Professionals</li>
                <li>✓ High Quality Products</li>
                <li>✓ Flexible Scheduling</li>

              </ul>

            </div>

            <div className="rounded-[35px] border border-[#EFE8DB] bg-white p-8 shadow-lg">

              <h3 className="mb-8 text-2xl font-semibold text-[#1E1E1E]">
                Salon Information
              </h3>

              <div className="space-y-6">

                <div className="flex items-start gap-4">

                  <Clock className="mt-1 text-[#C89B3C]" />

                  <div>

                    <p className="font-semibold">
                      Opening Hours
                    </p>

                    <p className="text-gray-600">
                      Mon - Sun
                      <br />
                      9:00 AM - 8:00 PM
                    </p>

                  </div>

                </div>

                <div className="flex items-start gap-4">

                  <Phone className="mt-1 text-[#C89B3C]" />

                  <div>

                    <p className="font-semibold">
                      Phone
                    </p>

                    <p className="text-gray-600">
                      +63 912 345 6789
                    </p>

                  </div>

                </div>

                <div className="flex items-start gap-4">

                  <MapPin className="mt-1 text-[#C89B3C]" />

                  <div>

                    <p className="font-semibold">
                      Location
                    </p>

                    <p className="text-gray-600">
                      Makati City,
                      Metro Manila,
                      Philippines
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </main>
  );
}