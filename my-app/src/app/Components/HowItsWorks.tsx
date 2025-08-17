
"use client";
import { CiViewList } from "react-icons/ci";
import { MdOutlineSettingsInputComponent } from "react-icons/md";
import { BsStars } from "react-icons/bs";
import { VscPreview } from "react-icons/vsc";

export default function HowitsWorks() {
  const steps = [
    {
      icon: <CiViewList />,
      title: "Upload Guest List",
      description: "Import Excel or CSV with family names, attendees, and preferences.",
      className: "bg-yellow-500",
    },
    {
      icon: <MdOutlineSettingsInputComponent />,
      title: "Set Preferences",
      description: "Choose table shapes, seating rules, and VIP spots.",
      className: "bg-[#A86523]",
    },
    {
      icon: <BsStars />,
      title: "Run Optimization",
      description: "Our algorithm arranges guests perfectly in seconds.",
      className: "bg-[#4B352A]",
    },
    {
      icon: <VscPreview />,
      title: "Review & Export",
      description: "Adjust manually if needed, then export maps or lists.",
      className: "bg-[#845331]",
    },
  ];

  return (
    <div className="w-full flex items-center justify-center pt-16 pb-20 bg-[#FEF2DE] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl w-full text-center font-sans">
        <h1 className="uppercase text-xl sm:text-2xl text-[#845331] font-bold mb-10">
          How It Works
        </h1>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center"
            >
              <div
                className={`w-full h-full p-6 sm:p-8 md:py-14 rounded-2xl hover:shadow-xl hover:shadow-black/20 shadow-md flex flex-col items-center justify-center text-white transition ${item.className}`}
              >
                <span className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl mb-4">
                  {item.icon}
                </span>
                <h3 className="text-base sm:text-lg md:text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm md:text-base text-white/90">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
