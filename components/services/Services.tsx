"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Scissors,
  Sparkles,
  Brush,
  Gem,
} from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Hair Styling",
    price: "From ₱850",
    description: "Luxury cuts, styling, coloring and premium hair treatments.",
  },
  {
    icon: Sparkles,
    title: "Facial Care",
    price: "From ₱1,200",
    description: "Deep cleansing, hydration and skin rejuvenation.",
  },
  {
    icon: Brush,
    title: "Makeup",
    price: "From ₱1,500",
    description: "Professional makeup for weddings and special events.",
  },
  {
    icon: Gem,
    title: "Nail Care",
    price: "From ₱650",
    description: "Luxury manicure, pedicure and elegant nail artistry.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-white py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <p className="uppercase tracking-[5px] text-[#C89B3C]">
            OUR SERVICES
          </p>

          <h2 className="mt-5 text-5xl font-light text-[#1E1E1E]">
            Beauty Services{" "}
            <span className="font-semibold text-[#C89B3C]">
              Designed For You
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Luxury salon services crafted to enhance your beauty with elegance,
            precision and exceptional care.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -12,
                }}
                className="group flex flex-col rounded-[32px] border border-[#EFE8DB] bg-gradient-to-b from-white to-[#FAF8F4] p-8 shadow-md transition-all duration-500 hover:border-[#C89B3C]/40 hover:shadow-2xl"
              >

                <div className="mb-8 inline-flex rounded-3xl border border-[#F3DFC0] bg-gradient-to-br from-[#FFF8EA] to-[#F6E8C8] p-5 shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg">

                  <Icon
                    size={32}
                    strokeWidth={2.2}
                    className="text-[#C89B3C] transition-all duration-500 group-hover:text-[#B8860B]"
                  />

                </div>

                <h3 className="text-2xl font-semibold text-[#1E1E1E]">
                  {service.title}
                </h3>

                <p className="mt-3 text-lg font-semibold text-[#C89B3C]">
                  {service.price}
                </p>

                <p className="mt-5 flex-grow leading-8 text-gray-600">
                  {service.description}
                </p>

                <Link
                  href="/booking"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-[#C89B3C] px-6 py-3.5 font-medium text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#B8860B] hover:shadow-2xl"
                >
                  Book Now →
                </Link>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}