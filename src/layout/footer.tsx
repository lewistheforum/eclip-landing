"use client";

import Image from "next/image";
import logo from "../../public/head/logo.png";
import x from "../../public/foot/x.png";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });
  return (
    <div className="text-black pt-20">
      <div className="flex flex-col justify-center items-center px-6 lg:px-32 pt-8 border-t border-[#D4D4D8]">
        <div className="flex flex-col justify-center items-center space-y-5">
          <motion.div
            ref={ref}
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1, ease: "easeIn", delay: 0.2 }}
            className="mb-3"
          >
            <Image
              src={logo}
              alt=""
              width={1000}
              height={1000}
              className="w-16 h-16"
            />
          </motion.div>
          <motion.div
            ref={ref}
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1, ease: "easeIn", delay: 0.4 }}
          >
            <Link href="https://x.com/eclipfoundation" target="_blank">
              <Image
                src={x}
                alt=""
                width={1000}
                height={1000}
                className="w-8 h-8"
              />
            </Link>
          </motion.div>
        </div>
        <motion.div
          ref={ref}
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1, ease: "easeIn", delay: 0.6 }}
          className="flex flex-col lg:flex-row justify-center items-center space-x-7 text-[#18181B] mt-5 mb-5 font-semibold text-lg"
        >
          <div className="flex flex-row justify-center items-center space-x-4 lg:space-x-7 text-[#18181B] mt-5 text-sm lg:text-base">
            <div
              className="cursor-pointer text-center"
              onClick={() => scrollToSection("mission")}
            >
              Mission statement
            </div>
            <div
              className="cursor-pointer text-center"
              onClick={() => scrollToSection("story")}
            >
              Our Story
            </div>
            <div
              className="cursor-pointer text-center"
              onClick={() => scrollToSection("focus")}
            >
              Investment Focus
            </div>
          </div>
          <div className="flex flex-row justify-center items-center space-x-4 lg:space-x-7 text-[#18181B] mt-5 text-sm lg:text-base">
            <div
              className="cursor-pointer text-center"
              onClick={() => scrollToSection("investment")}
            >
              Our Investment
            </div>
            {/* <div
              className="cursor-pointer text-center"
              onClick={() => scrollToSection("team")}
            >
              Team
            </div> */}
            <div
              className="cursor-pointer text-center"
              onClick={() => scrollToSection("process")}
            >
              Investment Process
            </div>
          </div>
          {/* <div className="flex flex-row justify-center items-center space-x-4 lg:space-x-7 text-[#18181B] mt-5 text-sm lg:text-base">
            <Link
              href="/privacy-policy"
              target="_blank"
              className="cursor-pointer text-center"
            >
              Privacy Policy
            </Link>
            <Link
              href="/term-and-conditions"
              target="_blank"
              className="cursor-pointer text-center"
            >
              Term And Conditions
            </Link>
          </div> */}
        </motion.div>
        <motion.div
          ref={ref}
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1, ease: "easeIn", delay: 0.8 }}
          className="text-4xl lg:text-9xl font-semibold"
          style={{
            backgroundImage: "linear-gradient(to bottom, #737271, #F4F4F5 85%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
            WebkitTextFillColor: "transparent",
          }}
        >
          ECLIP FOUNDATION{" "}
        </motion.div>
      </div>
    </div>
  );
};

export default Footer;
