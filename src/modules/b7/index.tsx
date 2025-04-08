"use client";

import Image from "next/image";
import logo from "../../../public/head/logo.png";
import FundingApplicationForm from "../components/form";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function B7() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });
  return (
    <div className="text-white my-40">
      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-5 px-6 lg:px-32">
        <div className="absolute z-10 inset-0 blur-sm left-[10%] lg:left-[37%] right-[10%] lg:right-[37%] top-[13%] -bottom-[13%] opacity-10 lg:opacity-20">
          <Image
            src={logo}
            alt=""
            width={1000}
            height={1000}
            className="w-full h-full"
          />
        </div>
        <motion.div
          ref={ref}
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1, ease: "easeIn" }}
          className="text-4xl lg:text-5xl text-left lg:text-center font-semibold"
        >
          <div
            className="mb-2"
            style={{
              backgroundImage: "linear-gradient(to right, #4D52A3, #C3AFD5)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              WebkitTextFillColor: "transparent",
            }}
          >
            Eclip Foundation{" "}
          </div>{" "}
          <div className="text-black">Innovation Fund</div>
        </motion.div>
        <motion.div
          ref={ref}
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1, ease: "easeIn" }}
          className="mt-3 lg:mt-10 z-20"
        >
          <div className="text-black text-lg lg:text-2xl mb-16 lg:mb-7">
            Eclip empowers visionaries shaping free internet access. We invest
            $5M–$15M in Web3 protocols that democratize digital resources,
            remove gatekeepers, and build user-owned networks, making the
            internet truly accessible to all.
          </div>
          <div className="flex">
            <FundingApplicationForm
              text="Contact Us"
              styleProps="bg-black text-white"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
