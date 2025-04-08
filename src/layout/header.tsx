"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import logo from "../../public/head/logo.png";
import main from "../../public/head/main.jpeg";
import x from "../../public/foot/x.png";
import "@/styles/styles.css";
import FundingApplicationForm from "@/modules/components/form";
import { motion, useInView } from "framer-motion";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { HyperText } from "@/components/ui/hyper";
import Link from "next/link";

export default function Header() {
  const [open, setOpen] = useState(false);
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });

  return (
    <div className="text-white">
      <motion.div
        ref={ref}
        initial={{ y: -10, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease: "easeIn" }}
        className="flex flex-row justify-between items-center px-6 lg:px-32 py-5 border-b border-[#D4D4D8]"
      >
        <div>
          <Image
            src={logo}
            alt=""
            width={1000}
            height={1000}
            className="w-full h-10"
          />
        </div>
        <div className="hidden lg:flex flex-row justify-center items-center space-x-7 text-[#18181B] pl-28">
          <div
            className="cursor-pointer"
            onClick={() => scrollToSection("mission")}
          >
            Mission statement
          </div>
          <div
            className="cursor-pointer"
            onClick={() => scrollToSection("story")}
          >
            Our Story
          </div>
          <div
            className="cursor-pointer"
            onClick={() => scrollToSection("focus")}
          >
            Investment Focus
          </div>
          <div
            className="cursor-pointer"
            onClick={() => scrollToSection("investment")}
          >
            Our Investment
          </div>
          {/* <div
            className="cursor-pointer"
            onClick={() => scrollToSection("team")}
          >
            Team
          </div> */}
          <div
            className="cursor-pointer"
            onClick={() => scrollToSection("process")}
          >
            Investment Process
          </div>
        </div>
        <FundingApplicationForm
          text="Submit Project"
          styleProps="bg-[#101012] text-white"
        />
        {/* <div className="hidden lg:flex px-8 py-3 bg-[#101012] text-white rounded-xl cursor-pointer">
          Submit Project
        </div> */}
        <div className="md:hidden flex justify-end">
          <label className="burger" htmlFor="burger">
            <input
              type="checkbox"
              id="burger"
              checked={open}
              onChange={() => setOpen(!open)}
            />
            <span></span>
            <span></span>
            <span></span>
          </label>
        </div>
      </motion.div>
      <div className="flex flex-col justify-center items-center space-y-5 pt-20 pb-10 lg:pb-20">
        <motion.div
          ref={ref}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1, ease: "easeIn" }}
          className="text-center"
        >
          <TypingAnimation>Reinventing the Internet&apos;s</TypingAnimation>
          <br className="hidden lg:flex" />
          <span className="text-3xl lg:text-7xl text-[#3F3F46]">
            Core Infrastructure
          </span>
        </motion.div>
        <motion.div
          ref={ref}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1, ease: "easeIn" }}
          className="text-[#27272A] pb-10 text-center px-6"
        >
          Pioneering the decentralized digital infrastructure revolution
        </motion.div>
        <motion.div
          ref={ref}
          initial={{ y: 0, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1, ease: "easeIn" }}
          className="relative flex flex-col justify-center items-center space-y-5 mx-6"
        >
          <Image
            src={main}
            alt=""
            fill
            priority
            className="object-cover rounded-xl"
          />
          <div className="relative pt-28 pb-20 px-12 lg:px-[350px] flex flex-col justify-center items-center space-y-5 text-center">
            <div className="cursor-default px-3 lg:px-10 py-3 bg-gradient-to-r from-[#4D52A3] to-[#C3AFD5] rounded-xl text-white font-bold text-lg lg:text-2xl">
              {/* FUNDING THE FUTURE
              <br className="lg:hidden flex" /> OF FREE INTERNET */}
              <HyperText>FUNDING THE FUTURE OF FREE INTERNET</HyperText>
            </div>
            <FundingApplicationForm
              text="Contact Us"
              styleProps="bg-white text-black text-base lg:text-sm"
            />
          </div>
        </motion.div>
      </div>

      {open && (
        <div className="fixed top-20 left-0 bottom-0 right-0 h-full w-full bg-[#f4f4f5] shadow-md z-20">
          <div className="flex flex-col space-y-5 py-10 px-6 font-normal text-3xl text-black">
            <div
              onClick={() => {
                scrollToSection("mission");
                setOpen(false);
              }}
            >
              Mission statement
            </div>
            <div
              onClick={() => {
                scrollToSection("story");
                setOpen(false);
              }}
            >
              Our Story
            </div>
            <div
              onClick={() => {
                scrollToSection("focus");
                setOpen(false);
              }}
            >
              Investment Focus
            </div>
            <div
              onClick={() => {
                scrollToSection("investment");
                setOpen(false);
              }}
            >
              Our Investment
            </div>
            {/* <div
              onClick={() => {
                scrollToSection("team");
                setOpen(false);
              }}
            >
              Team
            </div> */}
            <div
              onClick={() => {
                scrollToSection("process");
                setOpen(false);
              }}
            >
              Investment Process
            </div>
          </div>

          <div className="flex flex-col justify-start items-start space-y-2 px-6">
            <div className="text-[#A1A1AA] text-sm">Join Our Community</div>
            <Link href="https://x.com/eclipfoundation" target="_blank">
              {" "}
              <Image
                src={x}
                alt=""
                width={1000}
                height={1000}
                className="w-10 h-10"
              />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
