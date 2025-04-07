import React, { useEffect, useRef, useState } from "react";
import { toast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import CompleteForm from "./complete-form";

interface FormData {
  fullName: string;
  email: string;
  projectName: string;
  website: string;
  socialMedia: string;
  teamLocation: string;
  projectDescription: string;
  dealSize: string;
}

interface CompleteFormProps {
  onClose: () => void; // Changed from boolean to function
}

const FundingApplicationForm = ({ styleProps }: { styleProps: string }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isCompleteOpen, setIsCompleteOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    projectName: "",
    website: "",
    socialMedia: "",
    teamLocation: "",
    projectDescription: "",
    dealSize: "$200K",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // const handleFundingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   setFundingSize(Number(e.target.value));
  // };

  const rangeRef = useRef<HTMLInputElement>(null);
  const sliderRef = useRef<HTMLInputElement>(null);

  // const handleFundingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const index = parseInt(e.target.value);
  //   const dealSizes = ["$200K", "$500K", "$1M", "$5M", "$10M", "$15M"];
  //   setFormData((prev) => ({
  //     ...prev,
  //     dealSize: dealSizes[index],
  //   }));
  // };

  useEffect(() => {
    if (rangeRef.current) {
      const index = ["$200K", "$500K", "$1M", "$5M", "$10M", "$15M"].indexOf(
        formData.dealSize
      );
      const percentage = (index / 5) * 100;
      rangeRef.current.style.background = `linear-gradient(to right, white 0%, white ${percentage}%, #4D52A3 ${percentage}%, #C3AFD5 100%)`;
    }
  }, [formData.dealSize]);

  useEffect(() => {
    const updateGradient = () => {
      const input = sliderRef.current;
      if (input) {
        const value =
          ((Number(input.value) - Number(input.min)) /
            (Number(input.max) - Number(input.min))) *
          100;
        if (input) {
          input.style.background = `linear-gradient(to right, #4d52a3, #c3afd5) 0% ${value}%, var(--slider-bg) ${value}% 100%`;
        }
      }
    };

    const input = sliderRef.current;
    if (input) {
      input.addEventListener("input", updateGradient);
    }
    updateGradient(); // Initial call

    return () => {
      if (input) {
        input.removeEventListener("input", updateGradient);
      }
    };
  }, []);

  const validateForm = (): boolean => {
    // Removed undefined 'field' reference as it is not used or defined
    const requiredFields = [
      { field: "fullName", label: "Full Name" },
      { field: "email", label: "Email" },
      { field: "role", label: "Your Role" },
      { field: "projectName", label: "Project Name" },
      { field: "teamLocation", label: "Team Location" },
      { field: "projectDescription", label: "Project Description" },
    ];

    for (const field of requiredFields) {
      const value = formData[field.field as keyof FormData];
      if (typeof value === "string" && !value.trim()) {
        toast({
          title: "",
          description: `${field.label} is required.`,
          className: "bg-red-500 text-white border-red-600",
        });
        return false;
      }
    }

    if (formData.dealSize === "$0K") {
      toast({
        title: "",
        description: "Deal Size must be greater than $0M.",
        className: "bg-red-500 text-white border-red-600",
      });
      return false;
    }

    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      setIsFormOpen(false);
      setIsCompleteOpen(true);
      toast({
        title: "",
        description: "Submitted successfully!",
        className: "bg-green-500 text-white border-green-600",
      });
    }
    // console.log({ ...formData, fundingSize });
    // Handle form submission
  };

  const handleCompleteClose = () => {
    setIsCompleteOpen(false);
  };

  return (
    <>
      {/* Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogTrigger asChild>
          <div className={`cursor-pointer px-8 py-3 ${styleProps} rounded-xl`}>
            Contact Us
          </div>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[825px]">
          <DialogHeader></DialogHeader>
          <div className="flex justify-center items-center">
            <div className="overflow-y-auto h-[90vh] w-full max-w-4xl p-6 rounded-lg text-[#18181B]">
              <h1 className="text-4xl font-bold text-center mb-5">
                <span
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #4D52A3, #C3AFD5)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    color: "transparent",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Application Form
                </span>
              </h1>

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block mb-2 font-medium"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      placeholder="Enter your Full Name"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={formData.fullName}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block mb-2 font-medium">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter your Email"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label
                      htmlFor="projectName"
                      className="block mb-2 font-medium"
                    >
                      Project Name
                    </label>
                    <input
                      type="text"
                      id="projectName"
                      name="projectName"
                      placeholder="Enter your Project Name"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={formData.projectName}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <label htmlFor="website" className="block mb-2 font-medium">
                      Website
                    </label>
                    <input
                      type="url"
                      id="website"
                      name="website"
                      placeholder="Enter your website"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={formData.website}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label
                      htmlFor="socialMedia"
                      className="block mb-2 font-medium"
                    >
                      Social Media
                    </label>
                    <input
                      type="text"
                      id="socialMedia"
                      name="socialMedia"
                      placeholder="Enter Social Media"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={formData.socialMedia}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="teamLocation"
                      className="block mb-2 font-medium"
                    >
                      Team Location
                    </label>
                    <input
                      type="text"
                      id="teamLocation"
                      name="teamLocation"
                      placeholder="Enter Team Location"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={formData.teamLocation}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block mb-2 font-medium">
                    Choose Funding Size
                  </label>
                  <div className="flex flex-col items-center space-x-0 mt-1">
                    <div className="flex justify-between gap-[13px] lg:gap-[34px] w-full text-sm mb-3">
                      <div className="ml-0 lg:ml-0">$200K</div>
                      <div>$500K</div>
                      <div>$1M</div>
                      <div>$5M</div>
                      <div>$10M</div>
                      <div>$15M</div>
                    </div>
                    {/* <input
                ref={rangeRef}
                type="range"
                min="0"
                max="5"
                value={["$100K", "$500K", "$1M", "$5M", "$10M", "$15M"].indexOf(
                  formData.dealSize
                )}
                onChange={handleFundingChange}
                // className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-white"
                className="custom-range h-2 accent-white"
              /> */}

                    <div className="slider">
                      {/* <span className="volume">🔊</span> */}
                      <input
                        ref={sliderRef}
                        type="range"
                        className="level"
                        min="0"
                        max="100"
                        defaultValue="50"
                      />
                    </div>
                  </div>
                </div>
                <div className="mb-6">
                  <label
                    htmlFor="projectDescription"
                    className="block mb-2 font-medium"
                  >
                    Project Description
                  </label>
                  <textarea
                    id="projectDescription"
                    name="projectDescription"
                    rows={5}
                    placeholder="Why should we invest in your project?"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.projectDescription}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="flex justify-center mt-8">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-black text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    Contact Us
                  </button>
                </div>
              </form>
            </div>
          </div>
          <DialogFooter></DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Complete Dialog */}
      <Dialog open={isCompleteOpen} onOpenChange={setIsCompleteOpen}>
        <DialogContent className="sm:max-w-[825px]">
          <DialogHeader></DialogHeader>
          <CompleteForm onClose={handleCompleteClose} />
          <DialogFooter></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FundingApplicationForm;
