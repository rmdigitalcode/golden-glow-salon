"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const features = [
  "Certified Beauty Professionals",
  "Premium International Products",
  "Luxury Salon Experience",
  "Personalized Beauty Consultation",
];

export default function About() {
  return (
  <section
    id="about"
    className="bg-[#FAF8F4] py-28"
  >
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2">

        {/* LEFT IMAGE */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <Image
            src="/images/about.jpg"
            alt="Golden Glow Salon"
            width={700}
            height={800}
            className="rounded-[40px] object-cover shadow-2xl"
          />

          <div className="absolute -bottom-8 -right-8 rounded-[30px] bg-[#C89B3C] px-8 py-6 text-white shadow-xl">

            <h3 className="text-5xl font-bold">
              8+
            </h3>

            <p className="mt-2 text-sm uppercase tracking-[3px]">
              Years Experience
            </p>

          </div>

        </motion.div>

        {/* RIGHT CONTENT */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <p className="uppercase tracking-[5px] text-[#C89B3C]">
            ABOUT US
          </p>

          <h2 className="mt-5 text-5xl font-light leading-tight text-[#1E1E1E]">
            Beauty Beyond
            <br />

            <span className="font-semibold text-[#C89B3C]">
              Expectations
            </span>
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-600">
            At Golden Glow Salon, we believe beauty is about confidence,
            self-care, and feeling your absolute best. Our experienced
            stylists combine creativity with premium products to create
            personalized looks that reflect your unique style.
          </p>

          <div className="mt-10 space-y-5">

            {features.map((feature) => (

              <div
                key={feature}
                className="flex items-center gap-4"
              >

                <CheckCircle
                  size={22}
                  className="text-[#C89B3C]"
                />

                <p className="text-gray-700">
                  {feature}
                </p>

              </div>

            ))}

          </div>

          <button className="mt-12 rounded-full bg-[#C89B3C] px-8 py-4 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            Learn More
          </button>

        </motion.div>

      </div>
    </section>
  );
}