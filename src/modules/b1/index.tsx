"use client";

import Image from "next/image";
import main from "../../../public/body/b1-main.jpeg";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function B1() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "50px" });
  return (
    <motion.div
      ref={ref}
      initial={{ y: 30, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 1, ease: "easeIn" }}
      className="text-white grid grid-cols-1 lg:grid-cols-12 gap-7 px-6 lg:px-32 mt-10 mb-10"
    >
      <div className="col-span-12 lg:col-span-7">
        <div id="mission" className="flex rounded-md mb-7">
          <div className="bg-gradient-to-r from-[#4D52A3] to-[#C3AFD5] px-4 py-2 rounded-md text-xl">
            MISSION STATEMENT
          </div>
        </div>
        <div className="text-[#27272A] text-lg lg:text-3xl mb-6 mr-0 lg:mr-20 font-medium">
          At Eclip Foundation, we&apos;re pioneering the decentralized digital
          infrastructure revolution. We identify, fund, and scale protocols that
          reimagine the internet&apos;s core architecture—creating a
          permissionless, user-owned ecosystem where innovation thrives without
          gatekeepers.
        </div>
        <div className="text-[#27272A] text-base   lg:text-2xl">
          <div>Key Metrics</div>
          <ul>
            <li>&#8226; $124M+ Assets Under Management</li>
            <li>&#8226; 25+ Portfolio Projects</li>
            <li>&#8226; 4+ Years Experience</li>
            <li>&#8226; 6 Global Offices</li>
          </ul>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-5 rounded-xl">
        <Image
          src={main}
          alt=""
          width={1000}
          height={1000}
          className="w-full h-full object-cover rounded-xl"
        />
      </div>
    </motion.div>
  );
}
