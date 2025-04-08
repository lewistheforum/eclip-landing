"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function B6() {
  const items = [
    {
      number: 1,
      title: "Initial Assessment",
      content:
        "Reviews your pitch deck, project documentation, and technical architecture within 2 weeks of submission.",
    },
    {
      number: 2,
      title: "Founder Meeting",
      content:
        "If your project aligns with our investment thesis, we'll invite you to present to our investment team for a deep dive discussion.",
    },
    {
      number: 3,
      title: "Technical Diligence",
      content:
        "Our technical partners conduct a thorough evaluation of your technology, code quality, security practices, and scalability potential.",
    },
    {
      number: 4,
      title: "Market & Tokenomics Analysis",
      content:
        "We analyze your target market, competitive landscape, go-to-market strategy & tokenomics (if applicable).",
    },
    {
      number: 5,
      title: "Partnership & Terms",
      content:
        "Our investment committee makes the final decision, and we work with you to structure terms that align incentives for long-term success.",
    },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-1000px" });
  return (
    <div className="text-white px-6 lg:px-32 mt-20 lg:mt-40">
      <motion.div
        ref={ref}
        initial={{ y: 30, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease: "easeIn" }}
        id="process"
        className="hidden lg:flex mb-10"
      >
        <div className="bg-gradient-to-r from-[#4D52A3] to-[#C3AFD5] px-4 py-2 rounded-md text-xl">
          INVESTMENT PROCESS
        </div>
      </motion.div>

      <div id="process" className="lg:hidden flex mb-10">
        <div className="bg-gradient-to-r from-[#4D52A3] to-[#C3AFD5] px-4 py-2 rounded-md text-xl">
          INVESTMENT PROCESS
        </div>
      </div>
      <motion.div
        ref={ref}
        initial={{ y: 30, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease: "easeIn" }}
        className="hidden lg:flex text-[#101012] text-lg lg:text-2xl"
      >
        We employ a rigorous yet founder-friendly approach to evaluating
        opportunities and supporting our portfolio companies.
      </motion.div>

      <div className="lg:hidden flex text-[#101012] text-lg lg:text-2xl">
        We employ a rigorous yet founder-friendly approach to evaluating
        opportunities and supporting our portfolio companies.
      </div>
      {/* DESKTOP  */}
      <div className="hidden lg:flex flex-col gap-5 mt-10">
        {items.map((item, index) => (
          <motion.div
            ref={ref}
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1, ease: "easeIn", delay: index * 0.2 }}
            key={index}
          >
            <div className="flex flex-row gap-5 border border-[#A1A1AA] text-[#101012] rounded-xl py-3 px-5 hover:scale-105 transition-transform duration-500 ease-in-out cursor-pointer">
              <div className="flex justify-center items-center">
                <div className="text-xl font-semibold flex py-3 px-5 border border-[#A1A1AA] rounded-full text-[#101012]">
                  {item.number}
                </div>
              </div>
              <div>
                <div className="text-xl font-semibold mb-2">{item.title}</div>
                <div className="text-lg">{item.content}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      {/* MOBILE  */}
      <div className="lg:hidden mt-10 flex overflow-x-auto gap-4 px-0 mx-0 snap-x snap-mandatory scrollbar scrollbar-thumb-gray-300 scrollbar-track-gray-100 scroll-bar-style">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex flex-col gap-5 border border-[#A1A1AA] text-[#101012] rounded-xl py-8 px-5 flex-shrink-0 w-72"
          >
            <div className="flex justify-start items-center">
              <div className="text-xl font-semibold flex py-3 px-5 border border-[#A1A1AA] rounded-full text-[#101012]">
                {item.number}
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-2">
              <div className="text-xl text-black font-semibold mb-2">
                {item.title}
              </div>
              <div className="text-lg text-[#71717A]">{item.content}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
