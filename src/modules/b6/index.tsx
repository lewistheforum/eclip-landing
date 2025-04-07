"use client";

import Image from "next/image";
import i1 from "../../../public/body/b3-i1.png";
import i2 from "../../../public/body/b3-i2.png";
import i3 from "../../../public/body/b3-i3.png";
import i4 from "../../../public/body/b3-i4.png";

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
      title: "Initial Assessment",
      content:
        "Reviews your pitch deck, project documentation, and technical architecture within 2 weeks of submission.",
    },
    {
      number: 3,
      title: "Initial Assessment",
      content:
        "Reviews your pitch deck, project documentation, and technical architecture within 2 weeks of submission.",
    },
    {
      number: 4,
      title: "Initial Assessment",
      content:
        "Reviews your pitch deck, project documentation, and technical architecture within 2 weeks of submission.",
    },
    {
      number: 5,
      title: "Initial Assessment",
      content:
        "Reviews your pitch deck, project documentation, and technical architecture within 2 weeks of submission.",
    },
  ];
  return (
    <div className="text-white px-6 lg:px-32 mt-20 lg:mt-40">
      <div className="flex mb-10">
        <div className="bg-gradient-to-r from-[#4D52A3] to-[#C3AFD5] px-4 py-2 rounded-md text-xl">
          INVESTMENT PROCESS
        </div>
      </div>
      <div className="text-[#101012] text-lg lg:text-2xl">
        We employ a rigorous yet founder-friendly approach to evaluating
        opportunities and supporting our portfolio companies.
      </div>
      {/* DESKTOP  */}
      <div className="hidden lg:flex flex-col gap-5 mt-10">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex flex-row gap-5 border border-[#A1A1AA] text-[#101012] rounded-xl py-3 px-5"
          >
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
