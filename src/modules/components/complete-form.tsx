import Image from "next/image";
import main from "../../../public/body/success.png";

const CompleteForm = ({ onClose }: { onClose: () => void }) => {
  return (
    <div className="py-10">
      <div>
        <div className="flex justify-center items-center">
          <Image
            src={main}
            alt=""
            width={1000}
            height={1000}
            className="w-1/4 h-full"
          />
        </div>
        <div className="text-5xl text-center my-5">
          <span
            className=""
            style={{
              backgroundImage: "linear-gradient(to right, #4D52A3, #C3AFD5)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              WebkitTextFillColor: "transparent",
            }}
          >
            Application Form
          </span>
        </div>
        <div className="text-[#27272A] text-center">
          Your Project is now under review
        </div>
      </div>
      <div
        className="flex justify-center items-center mt-10 cursor-pointer"
        onClick={onClose}
      >
        <div className="px-10 py-3 bg-black text-white rounded-xl">Done</div>
      </div>
    </div>
  );
};

export default CompleteForm;
