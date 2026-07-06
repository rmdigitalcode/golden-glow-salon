"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#FAF8F4] py-28"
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
            CONTACT US
          </p>

          <h2 className="mt-5 text-5xl font-light text-[#1E1E1E]">
            Let's Create Your{" "}
            <span className="font-semibold text-[#C89B3C]">
              Perfect Look
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Whether you're planning a makeover or simply have a question,
            we're here to make your salon experience effortless.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[40px] border border-[#EFE8DB] bg-gradient-to-b from-white to-[#FAF8F4] p-10 shadow-xl"
          >

            <div className="space-y-8">

              {[
                {
                  icon: MapPin,
                  title: "Visit Us",
                  text: "Makati City, Metro Manila, Philippines",
                },
                {
                  icon: Phone,
                  title: "Call Us",
                  text: "+63 912 345 6789",
                },
                {
                  icon: Mail,
                  title: "Email",
                  text: "hello@goldenglow.ph",
                },
                {
                  icon: Clock,
                  title: "Opening Hours",
                  text: "Monday - Sunday\n9:00 AM - 8:00 PM",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="group flex items-start gap-5 rounded-3xl transition-all duration-300 hover:bg-white hover:p-4"
                  >
                    <div className="rounded-2xl border border-[#F3DFC0] bg-gradient-to-br from-[#FFF8EA] to-[#F6E8C8] p-4 transition-all duration-300 group-hover:scale-110">

                      <Icon
                        size={24}
                        className="text-[#C89B3C]"
                      />

                    </div>

                    <div>

                      <h3 className="text-xl font-semibold text-[#1E1E1E]">
                        {item.title}
                      </h3>

                      <p className="mt-2 whitespace-pre-line leading-7 text-gray-600">
                        {item.text}
                      </p>

                    </div>

                  </div>
                );
              })}

            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-[40px] border border-[#EFE8DB] shadow-2xl"
          >

            <iframe
              src="https://www.google.com/maps?q=Makati+City,+Metro+Manila&output=embed"
              className="h-full min-h-[560px] w-full border-0"
              loading="lazy"
            />

          </motion.div>

        </div>

      </div>
    </section>
  );
}