"use client";

import Image from "next/image";
import i1 from "../../../public/body/b3-i1.png";
import i2 from "../../../public/body/b3-i2.png";
import i3 from "../../../public/body/b3-i3.png";
import i4 from "../../../public/body/b3-i4.png";
import { Swiper as SwiperCore } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

export default function B3() {
  const items = [
    {
      logo: i1,
      title: "Web3 Infrastructure",
      content:
        "We invest in foundational protocols building the backbone of tomorrow's internet, including Layer 1 & 2 solutions, interoperability protocols, and decentralized storage networks.",
    },
    {
      logo: i2,
      title: "Web3 Infrastructure",
      content:
        "We invest in foundational protocols building the backbone of tomorrow's internet, including Layer 1 & 2 solutions, interoperability protocols, and decentralized storage networks.",
    },
    {
      logo: i3,
      title: "Web3 Infrastructure",
      content:
        "We invest in foundational protocols building the backbone of tomorrow's internet, including Layer 1 & 2 solutions, interoperability protocols, and decentralized storage networks.",
    },
    {
      logo: i4,
      title: "Web3 Infrastructure",
      content:
        "We invest in foundational protocols building the backbone of tomorrow's internet, including Layer 1 & 2 solutions, interoperability protocols, and decentralized storage networks.",
    },
  ];

  let swiperInstance: SwiperCore | null = null;

  return (
    <div className="text-white px-6 lg:px-32 mt-20 lg:mt-40">
      <div className="flex mb-10">
        <div className="bg-gradient-to-r from-[#4D52A3] to-[#C3AFD5] px-4 py-2 rounded-md text-xl">
          INVESTMENT FOCUS
        </div>
      </div>
      {/* DESKTOP  */}
      <div className="hidden lg:grid grid-cols-2 gap-5">
        <div className="flex flex-col gap-5">
          <div className="border border-[#A1A1AA] rounded-xl p-5 text-">
            <div className="mb-7">
              <Image
                src={i1}
                alt=""
                width={1000}
                height={1000}
                className="w-12 h-12 object-cover"
              />
            </div>
            <div className="text-[#18181B] text-3xl font-semibold mb-5">
              Web3 Infrastructure
            </div>
            <div className="text-[#71717A] text-xl">
              We invest in foundational protocols building the backbone of
              tomorrow's internet, including Layer 1 & 2 solutions,
              interoperability protocols, and decentralized storage networks.
            </div>
          </div>
          <div className="border border-[#A1A1AA] rounded-xl p-5 text-">
            <div className="mb-7">
              <Image
                src={i3}
                alt=""
                width={1000}
                height={1000}
                className="w-12 h-12 object-cover"
              />
            </div>
            <div className="text-[#18181B] text-3xl font-semibold mb-5">
              Web3 Infrastructure
            </div>
            <div className="text-[#71717A] text-xl">
              We invest in foundational protocols building the backbone of
              tomorrow's internet, including Layer 1 & 2 solutions,
              interoperability protocols, and decentralized storage networks.
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <div className="border border-[#A1A1AA] rounded-xl p-5 text-">
            <div className="mb-7">
              <Image
                src={i2}
                alt=""
                width={1000}
                height={1000}
                className="w-12 h-12 object-cover"
              />
            </div>
            <div className="text-[#18181B] text-3xl font-semibold mb-5">
              Web3 Infrastructure
            </div>
            <div className="text-[#71717A] text-xl">
              We invest in foundational protocols building the backbone of
              tomorrow's internet, including Layer 1 & 2 solutions,
              interoperability protocols, and decentralized storage networks.
            </div>
          </div>{" "}
          <div className="border border-[#A1A1AA] rounded-xl p-5 text-">
            <div className="mb-7">
              <Image
                src={i4}
                alt=""
                width={1000}
                height={1000}
                className="w-12 h-12 object-cover"
              />
            </div>
            <div className="text-[#18181B] text-3xl font-semibold mb-5">
              Web3 Infrastructure
            </div>
            <div className="text-[#71717A] text-xl">
              We invest in foundational protocols building the backbone of
              tomorrow's internet, including Layer 1 & 2 solutions,
              interoperability protocols, and decentralized storage networks.
            </div>
          </div>
        </div>
      </div>
      {/* MOBILE  */}
      <div className="lg:hidden flex">
        <Swiper
          onSwiper={(swiper) => (swiperInstance = swiper)}
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          autoplay={{
            delay: 3000,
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
          className="w-full lg:w-[100%] h-[400px]"
        >
          {items.map((book, index) => (
            <SwiperSlide key={index} className="">
              <div className="border border-[#A1A1AA] rounded-xl p-5 text-">
                <div className="mb-7">
                  <Image
                    src={book.logo}
                    alt=""
                    width={1000}
                    height={1000}
                    className="w-12 h-12 object-cover"
                  />
                </div>
                <div className="text-[#18181B] text-3xl font-semibold mb-5">
                  {book.title}
                </div>
                <div className="text-[#71717A] text-xl">{book.content}</div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
