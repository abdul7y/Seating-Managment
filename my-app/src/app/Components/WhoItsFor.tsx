
"use client";
import { FaCheck } from "react-icons/fa";
import { RiTeamLine } from "react-icons/ri";
import { LuBriefcaseBusiness } from "react-icons/lu";
import { GiDiamondRing } from "react-icons/gi";
import { MdOutlineEventAvailable } from "react-icons/md";

export default function Target() {
  const target = [
    { title: "Business Account Owners", icon: <LuBriefcaseBusiness /> },
    { title: "Event Planners", icon: <MdOutlineEventAvailable /> },
    { title: "Corporate Teams", icon: <RiTeamLine /> },
    { title: "Wedding Organizers", icon: <GiDiamondRing /> },
  ];

  const info = [
    "Manage multiple events with complete control.",
    "Impress clients with personalized seating maps.",
    "Organize large conferences without seating chaos.",
    "Keep families and friends together stress-free.",
  ];

  return (
    <div className="w-full flex items-center justify-center pt-20 pb-20 bg-gray-100 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
        
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="uppercase text-xl sm:text-2xl text-[#845331] font-bold mb-2">
              Our Target
            </h2>
            <h2 className="dm-serif-font text-4xl sm:text-5xl lg:text-6xl">
              Who It's For
            </h2>
          </div>

          <ul className="space-y-4 mt-6">
            {info.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-[#845331] text-lg sm:text-xl font-bold flex-shrink-0 mt-1">
                  <FaCheck />
                </span>
                <span className="font-sans sm:font-semibold text-gray-600 text-sm sm:text-base lg:text-lg">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div>
            <button className="mt-8 px-6 py-3 bg-[#845331] hover:bg-[#4B352A] transition-all duration-300 font-semibold text-white rounded-full cursor-pointer">
              View More
            </button>
          </div>
        </div>

        
        <div className="grid grid-cols-2 gap-5">
          {target.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-center items-center text-center shadow-lg transition-all duration-300 p-4 py-12 hover:bg-[#845331] hover:text-white bg-white rounded-xl"
            >
              <span className="text-5xl sm:text-6xl lg:text-7xl mb-4">
                {item.icon}
              </span>
              <span className="font-sans sm:font-semibold text-sm sm:text-base lg:text-lg">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
