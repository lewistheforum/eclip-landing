"use client";

import Image from "next/image";
import main from "../../../public/body/b2-main.jpeg";
import "@/styles/styles.css";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function B2() {
  const [selectedTitle, setSelectedTitle] = useState("title1");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "20px" });
  return (
    <motion.div
      ref={ref}
      initial={{ y: 30, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 1, ease: "easeIn" }}
      className="text-white grid grid-cols-1 lg:grid-cols-12 gap-7 px-6 lg:px-32 mt-20 lg:mt-40"
    >
      <div className="col-span-12 lg:col-span-7">
        <div id="story" className="flex rounded-md mb-7">
          <div className="bg-gradient-to-r from-[#4D52A3] to-[#C3AFD5] px-4 py-2 rounded-md text-xl">
            OUR STORY
          </div>
        </div>
        <div className="text-[#27272A] text-lg lg:text-3xl mb-6 mr-0 lg:mr-20 font-medium">
          Eclip Foundation emerged from a shared vision of an internet without
          intermediaries. We believe infrastructure-level innovation will create
          the most profound and lasting impact on the digital landscape.
        </div>
        <div className="radio-inputs !w-full lg:!w-[80%]">
          <label className="radio" onClick={() => setSelectedTitle("title1")}>
            <input
              type="radio"
              checked={selectedTitle === "title1"}
              name="radio"
            />
            <span className="name !text-[11px] lg:!text-base">FREEDOM</span>
          </label>
          <label className="radio" onClick={() => setSelectedTitle("title2")}>
            <input
              type="radio"
              checked={selectedTitle === "title2"}
              name="radio"
            />
            <span className="name !text-[11px] lg:!text-base">INNOVATION</span>
          </label>
          <label className="radio" onClick={() => setSelectedTitle("title3")}>
            <input
              type="radio"
              checked={selectedTitle === "title3"}
              name="radio"
            />
            <span className="name !text-[11px] lg:!text-base">
              ACCESSIBILITY
            </span>
          </label>
          <label className="radio" onClick={() => setSelectedTitle("title4")}>
            <input
              type="radio"
              checked={selectedTitle === "title4"}
              name="radio"
            />
            <span className="name !text-[11px] lg:!text-base">
              SUSTAINABILITY
            </span>
          </label>
        </div>
        <div className="text-[#27272A] text-md lg:text-lg mt-3">
          {selectedTitle === "title1"
            ? "Supporting digital autonomy"
            : selectedTitle === "title2"
            ? "Embracing breakthrough technologies"
            : selectedTitle === "title3"
            ? "Building for everyone"
            : "Creating lasting solutions"}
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
