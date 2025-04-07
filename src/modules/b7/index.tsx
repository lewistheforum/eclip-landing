"use client";

import Image from "next/image";
import logo from "../../../public/head/logo.png";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import FundingApplicationForm from "../components/form";

export default function B7() {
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
        <div className="text-4xl lg:text-5xl text-left lg:text-center font-semibold">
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
        </div>
        <div className="mt-3 lg:mt-10 z-20">
          <div className="text-black text-lg lg:text-2xl mb-16 lg:mb-7">
            Eclip empowers visionaries shaping free internet access. We invest
            $5M–$15M in Web3 protocols that democratize digital resources,
            remove gatekeepers, and build user-owned networks, making the
            internet truly accessible to all.
          </div>
          <div className="flex">
            <Dialog>
              <DialogTrigger asChild>
                <div className="cursor-pointer px-8 py-3 bg-black text-white rounded-md">
                  Contact Us
                </div>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[825px]">
                <DialogHeader></DialogHeader>
                <FundingApplicationForm />
                <DialogFooter></DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
}
