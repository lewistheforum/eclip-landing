"use client";

import Image from "next/image";
import op1i1 from "../../../public/body/b4-main1.png";
import op1i2 from "../../../public/body/b4-main2.png";
import op1i3 from "../../../public/body/b4-main3.png";
import op2i1 from "../../../public/body/b4-main4.png";
import op2i2 from "../../../public/body/b4-main5.png";
import op2i3 from "../../../public/body/b4-main6.png";
import op3i1 from "../../../public/body/b4-main7.png";
import op3i2 from "../../../public/body/b4-main8.png";
import op3i3 from "../../../public/body/b4-main9.png";
import "@/styles/styles.css";
import { useRef, useState } from "react";
// import { Swiper as SwiperCore } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import { motion, useInView } from "framer-motion";

export default function B4() {
  // let swiperInstance: SwiperCore | null = null;

  const options1 = [{ image: op1i1 }, { image: op1i2 }, { image: op1i3 }];
  const options2 = [{ image: op2i1 }, { image: op2i2 }, { image: op2i3 }];
  const options3 = [{ image: op3i1 }, { image: op3i2 }, { image: op3i3 }];

  const [selectedOption, setSelectedOption] = useState("option1");

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });
  return (
    <div className="text-white px-6 lg:px-32 mb-10 mt-20 lg:mt-40">
      <motion.div
        ref={ref}
        initial={{ y: 30, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease: "easeIn" }}
        id="investment"
        className="flex justify-start lg:justify-center items-center mb-10"
      >
        <div className="bg-gradient-to-r from-[#4D52A3] to-[#C3AFD5] px-4 py-2 rounded-md text-xl">
          OUR INVESTMENT
        </div>
      </motion.div>
      <motion.div
        ref={ref}
        initial={{ y: 30, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease: "easeIn" }}
      >
        <div className="radio-inputs1 !w-[100%] lg:!w-[50%] mx-auto">
          <label
            className="radio1"
            onClick={() => setSelectedOption("option1")}
          >
            <input
              type="radio"
              checked={selectedOption === "option1"}
              name="radio1"
            />
            <span className="name">STARTX</span>
          </label>

          <label
            className="radio1"
            onClick={() => setSelectedOption("option2")}
          >
            <input
              type="radio"
              checked={selectedOption === "option2"}
              name="radio1"
            />
            <span className="name">CDL</span>
          </label>
          <label
            className="radio1"
            onClick={() => setSelectedOption("option3")}
          >
            <input
              type="radio"
              checked={selectedOption === "option3"}
              name="radio1"
            />
            <span className="name">SOLIX</span>
          </label>
        </div>

        {selectedOption === "option1" && (
          <>
            {/* // DESKTOP */}
            <div className="hidden lg:grid grid-cols-3 gap-5 mt-10">
              <div className="relative hover:scale-105 duration-300 ease-in-out">
                <Image
                  src={op1i1}
                  alt=""
                  width={1000}
                  height={1000}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative hover:scale-105 duration-300 ease-in-out">
                <Image
                  src={op1i2}
                  alt=""
                  width={1000}
                  height={1000}
                  className="w-full h-full object-cover"
                />
              </div>{" "}
              <div className="relative hover:scale-105 duration-300 ease-in-out">
                <Image
                  src={op1i3}
                  alt=""
                  width={1000}
                  height={1000}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* MOBILE  */}
            <div className="lg:hidden flex mt-10">
              <Swiper
                // onSwiper={(swiper) => (swiperInstance = swiper)}
                effect={"coverflow"}
                grabCursor={true}
                centeredSlides={true}
                autoplay={{
                  delay: 2000,
                  disableOnInteraction: false,
                }}
                breakpoints={{
                  300: {
                    slidesPerView: 1,
                  },
                  1024: {
                    slidesPerView: 3,
                  },
                }}
                loop={true}
                spaceBetween={30}
                pagination={{
                  clickable: true,
                  bulletClass: "swiper-pagination-bullet",
                  bulletActiveClass: "swiper-pagination-bullet-active bg-white",
                }}
                modules={[Pagination, Navigation, Autoplay]}
                className="w-full lg:w-[100%] h-[520px]"
              >
                {options1.map((book, index) => (
                  <SwiperSlide key={index} className="">
                    <div className="relative">
                      <Image
                        src={book.image}
                        alt=""
                        width={1000}
                        height={1000}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </>
        )}
        {selectedOption === "option2" && (
          <>
            {/* // DESKTOP */}
            <div className="hidden lg:grid grid-cols-3 gap-5 mt-10">
              <div className="relative hover:scale-105 duration-300 ease-in-out">
                <Image
                  src={op2i1}
                  alt=""
                  width={1000}
                  height={1000}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative hover:scale-105 duration-300 ease-in-out">
                <Image
                  src={op2i2}
                  alt=""
                  width={1000}
                  height={1000}
                  className="w-full h-full object-cover"
                />
              </div>{" "}
              <div className="relative hover:scale-105 duration-300 ease-in-out">
                <Image
                  src={op2i3}
                  alt=""
                  width={1000}
                  height={1000}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* MOBILE  */}
            <div className="lg:hidden flex mt-10">
              <Swiper
                // onSwiper={(swiper) => (swiperInstance = swiper)}
                effect={"coverflow"}
                grabCursor={true}
                centeredSlides={true}
                autoplay={{
                  delay: 2000,
                  disableOnInteraction: false,
                }}
                breakpoints={{
                  300: {
                    slidesPerView: 1,
                  },
                  1024: {
                    slidesPerView: 3,
                  },
                }}
                loop={true}
                spaceBetween={30}
                pagination={{
                  clickable: true,
                  bulletClass: "swiper-pagination-bullet",
                  bulletActiveClass: "swiper-pagination-bullet-active bg-white",
                }}
                modules={[Pagination, Navigation, Autoplay]}
                className="w-full lg:w-[100%] h-[520px]"
              >
                {options2.map((book, index) => (
                  <SwiperSlide key={index} className="">
                    <div className="relative">
                      <Image
                        src={book.image}
                        alt=""
                        width={1000}
                        height={1000}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </>
        )}
        {selectedOption === "option3" && (
          <>
            {/* // DESKTOP */}
            <div className="hidden lg:grid grid-cols-3 gap-5 mt-10">
              <div className="relative hover:scale-105 duration-300 ease-in-out">
                <Image
                  src={op3i1}
                  alt=""
                  width={1000}
                  height={1000}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative hover:scale-105 duration-300 ease-in-out">
                <Image
                  src={op3i2}
                  alt=""
                  width={1000}
                  height={1000}
                  className="w-full h-full object-cover"
                />
              </div>{" "}
              <div className="relative hover:scale-105 duration-300 ease-in-out">
                <Image
                  src={op3i3}
                  alt=""
                  width={1000}
                  height={1000}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* MOBILE  */}
            <div className="lg:hidden flex mt-10">
              <Swiper
                // onSwiper={(swiper) => (swiperInstance = swiper)}
                effect={"coverflow"}
                grabCursor={true}
                centeredSlides={true}
                autoplay={{
                  delay: 2000,
                  disableOnInteraction: false,
                }}
                breakpoints={{
                  300: {
                    slidesPerView: 1,
                  },
                  1024: {
                    slidesPerView: 3,
                  },
                }}
                loop={true}
                spaceBetween={30}
                pagination={{
                  clickable: true,
                  bulletClass: "swiper-pagination-bullet",
                  bulletActiveClass: "swiper-pagination-bullet-active bg-white",
                }}
                modules={[Pagination, Navigation, Autoplay]}
                className="w-full lg:w-[100%] h-[520px]"
              >
                {options3.map((book, index) => (
                  <SwiperSlide key={index} className="">
                    <div className="relative">
                      <Image
                        src={book.image}
                        alt=""
                        width={1000}
                        height={1000}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
