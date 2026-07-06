"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  "/images/gallery1.jpg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
  "/images/gallery4.jpg",
  "/images/gallery5.jpg",
  "/images/gallery6.jpg",
];

export default function Gallery() {
  return (
    <section
      id="gallery"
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
            OUR GALLERY
          </p>

          <h2 className="mt-5 text-5xl font-light text-[#1E1E1E]">
            Experience the{" "}
            <span className="font-semibold text-[#C89B3C]">
              Golden Glow
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Discover our elegant salon interiors, expert artistry and the
            luxurious beauty experience that keeps our clients coming back.
          </p>
        </motion.div>

        <div className="grid auto-rows-[280px] gap-6 md:grid-cols-2 lg:grid-cols-4">

          {images.map((image, index) => {

            const large =
              index === 0 || index === 3;

            return (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -8 }}
                className={`group relative overflow-hidden rounded-[32px] shadow-lg ${
                  large
                    ? "md:row-span-2"
                    : ""
                }`}
              >

                <Image
                  src={image}
                  alt={`Golden Glow Gallery ${index + 1}`}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                <div className="absolute bottom-0 left-0 right-0 translate-y-10 p-6 text-white transition duration-500 group-hover:translate-y-0">

                  <h3 className="text-2xl font-semibold">
                    Golden Glow
                  </h3>

                  <p className="mt-2 text-sm text-white/90">
                    Luxury Beauty Experience
                  </p>

                </div>

              </motion.div>

            );
          })}

        </div>

      </div>
    </section>
  );
}