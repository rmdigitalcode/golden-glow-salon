"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#111111]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            exit={{
              scale: 1.2,
              opacity: 0,
            }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl font-light text-white">
              Golden
              <span className="font-semibold text-[#C89B3C]">
                {" "}Glow
              </span>
            </h1>

            <p className="mt-4 tracking-[8px] text-sm text-gray-400">
              LUXURY SALON
            </p>

            <div className="mx-auto mt-8 h-1 w-48 overflow-hidden rounded-full bg-white/10">

              <motion.div
                className="h-full bg-[#C89B3C]"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1 }}
              />

            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}