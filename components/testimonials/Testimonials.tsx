"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sophia Cruz",
    role: "Regular Client",
    image: "/images/client1.jpg",
    review:
      "Golden Glow Salon completely transformed my hair. The team was professional, friendly, and the results exceeded my expectations.",
  },
  {
    name: "Angela Reyes",
    role: "Bride",
    image: "/images/client2.jpg",
    review:
      "I booked my bridal makeover here and couldn't be happier. Everything from makeup to hairstyle was simply perfect.",
  },
  {
    name: "Michelle Santos",
    role: "Business Owner",
    image: "/images/client3.jpg",
    review:
      "The atmosphere is luxurious and relaxing. I always leave feeling refreshed and confident after every visit.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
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
            TESTIMONIALS
          </p>

          <h2 className="mt-5 text-5xl font-light text-[#1E1E1E]">
            Loved By
            <span className="font-semibold text-[#C89B3C]">
              {" "}Our Clients
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Every visit is designed to deliver confidence, elegance and an
            unforgettable beauty experience.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">

          {testimonials.map((testimonial, index) => (

            <motion.div
              key={testimonial.name}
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
              className="group relative overflow-hidden rounded-[32px] border border-[#EFE8DB] bg-gradient-to-b from-white to-[#FAF8F4] p-8 shadow-md transition-all duration-500 hover:border-[#C89B3C]/40 hover:shadow-2xl"
            >

              <div className="absolute right-8 top-8 opacity-10 transition-all duration-500 group-hover:scale-110 group-hover:opacity-20">
                <Quote size={70} />
              </div>

              <div className="mb-8 flex items-center gap-1">

                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    fill="#C89B3C"
                    className="text-[#C89B3C]"
                  />
                ))}

              </div>

              <p className="min-h-[170px] leading-8 text-gray-600">
                "{testimonial.review}"
              </p>

              <div className="mt-8 flex items-center gap-4 border-t border-[#EFE8DB] pt-6">

                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={64}
                  height={64}
                  className="rounded-full border-2 border-[#F3DFC0] object-cover"
                />

                <div>

                  <h3 className="text-lg font-semibold text-[#1E1E1E]">
                    {testimonial.name}
                  </h3>

                  <p className="text-sm text-[#C89B3C]">
                    {testimonial.role}
                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}