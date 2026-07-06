"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Award,
  HeartHandshake,
  Star,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Premium Products",
    description:
      "We use internationally trusted beauty brands for healthier hair, glowing skin, and long-lasting results.",
  },
  {
    icon: Award,
    title: "Certified Stylists",
    description:
      "Our experienced beauty professionals provide personalized services with exceptional attention to detail.",
  },
  {
    icon: HeartHandshake,
    title: "Luxury Experience",
    description:
      "Enjoy a relaxing, hygienic, and elegant salon atmosphere designed for complete comfort.",
  },
  {
    icon: Star,
    title: "Top Rated Service",
    description:
      "Trusted by thousands of happy clients for premium beauty experiences and outstanding customer care.",
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <p className="uppercase tracking-[5px] text-[#C89B3C]">
            WHY CHOOSE US
          </p>

          <h2 className="mt-5 text-5xl font-light text-[#1E1E1E]">
            Experience the
            <span className="font-semibold text-[#C89B3C]">
              {" "}Golden Difference
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Every appointment is designed to deliver luxury,
            confidence, and a memorable beauty experience from
            the moment you walk in.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -10,
                }}
                className="rounded-[32px] border border-[#EFE8DB] bg-[#FAF8F4] p-8 shadow-sm transition-all duration-300 hover:shadow-2xl"
              >
                <div className="mb-8 inline-flex rounded-2xl bg-[#F6E8C8] p-5">

                  <Icon
                    size={30}
                    className="text-[#C89B3C]"
                  />

                </div>

                <h3 className="mb-5 text-2xl font-semibold text-[#1E1E1E]">
                  {feature.title}
                </h3>

                <p className="leading-8 text-gray-600">
                  {feature.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}