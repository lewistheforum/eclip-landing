"use client";

import Image from "next/image";
import avt1 from "../../../public/body/b5-main1.png";
import avt2 from "../../../public/body/b5-main2.png";
import avt3 from "../../../public/body/b5-main3.png";
import avt4 from "../../../public/body/b5-main4.png";
import "@/styles/styles.css";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function B5() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });
  return (
    <div className="text-white px-6 lg:px-32 mb-10 mt-20 lg:mt-40">
      <motion.div
        ref={ref}
        initial={{ y: 30, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease: "easeIn" }}
        id="team"
        className="flex justify-start lg:justify-center items-center mb-10"
      >
        <div className="bg-gradient-to-r from-[#4D52A3] to-[#C3AFD5] px-4 py-2 rounded-md text-xl">
          TEAM
        </div>
      </motion.div>
      <motion.div
        ref={ref}
        initial={{ y: 30, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease: "easeIn" }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-5"
      >
        <div className="flex flex-col gap-5">
          <div className="rounded-xl p-0">
            <div className="relative group hover:scale-105 duration-500 ease-in-out">
              <Image
                src={avt1}
                alt=""
                width={1000}
                height={1000}
                className="w-full h-[400px] lg:h-[550px] object-cover rounded-xl"
              />
              <div className="absolute bottom-[10%] left-0 right-0">
                <div className="text-3xl lg:text-4xl text-center">
                  Andrew Bennett
                </div>
                <div className="text-base lg:text-lg text-center">
                  Co-Founder & CEO
                </div>
              </div>
            </div>
          </div>
          <div className="lg:hidden flex rounded-xl p-0">
            <div className="relative group hover:scale-105 duration-500 ease-in-out">
              <Image
                src={avt3}
                alt=""
                width={1000}
                height={1000}
                className="w-full h-[400px] lg:h-[550px] object-cover rounded-xl"
              />
              <div className="absolute bottom-[10%] left-0 right-0">
                <div className="text-3xl lg:text-4xl text-center">
                  Robert Mitchell
                </div>
                <div className="text-base lg:text-lg text-center">
                  Co-Founder & CEO
                </div>
              </div>
            </div>
          </div>
          <div className="hidden lg:flex rounded-xl p-0">
            <div className="relative group hover:scale-105 duration-500 ease-in-out  w-full">
              <Image
                src={avt2}
                alt=""
                width={1000}
                height={1000}
                className="w-full h-[400px] lg:h-[550px] object-cover rounded-xl"
              />
              <div className="absolute bottom-[10%] left-0 right-0">
                <div className="text-3xl lg:text-4xl text-center">
                  Christopher Wells
                </div>
                <div className="text-base lg:text-lg text-center">
                  Head of Product & Strategy
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <div className="lg:hidden flex rounded-xl p-0">
            <div className="relative group hover:scale-105 duration-500 ease-in-out">
              <Image
                src={avt2}
                alt=""
                width={1000}
                height={1000}
                className="w-full h-[400px] lg:h-[550px] object-cover rounded-xl"
              />
              <div className="absolute bottom-[10%] left-0 right-0">
                <div className="text-3xl lg:text-4xl text-center">
                  Christopher Wells
                </div>
                <div className="text-base lg:text-lg text-center">
                  Head of Product & Strategy
                </div>
              </div>
            </div>
          </div>
          <div className="hidden lg:flex rounded-xl p-0">
            <div className="relative group hover:scale-105 duration-500 ease-in-out w-full">
              <Image
                src={avt3}
                alt=""
                width={1000}
                height={1000}
                className="w-full h-[400px] lg:h-[550px] object-cover rounded-xl"
              />
              <div className="absolute bottom-[10%] left-0 right-0">
                <div className="text-3xl lg:text-4xl text-center">
                  Robert Mitchell
                </div>
                <div className="text-base lg:text-lg text-center">
                  Co-Founder & CEO
                </div>
              </div>
            </div>
          </div>{" "}
          <div className="rounded-xl p-0">
            <div className="relative group hover:scale-105 duration-500 ease-in-out">
              <Image
                src={avt4}
                alt=""
                width={1000}
                height={1000}
                className="w-full h-[400px] lg:h-[550px] object-cover rounded-xl"
              />
              <div className="absolute bottom-[10%] left-0 right-0">
                <div className="text-3xl lg:text-4xl text-center">Mei Lin</div>
                <div className="text-lg text-center">
                  Head of Business Development
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
