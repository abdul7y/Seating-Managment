
"use client";

import { useState } from "react";
import { FaCheck } from "react-icons/fa6";

interface Plan {
  name: string;
  price: string;
  description: string;
  features: string[];
  buttonText: string;
  buttonStyle?: string;
  highlighted?: boolean;
  badge?: string;
}

const plans: Plan[] = [
  {
    name: "Starter",
    price: "$0/month",
    description:
      "Perfect for small private events and first-time users who want to try smart seating.",
    features: [
      "Up to 50 Guests",
      "Basic Seating Optimization",
      "Manual Drag & Drop Editing",
      "PDF Seating Chart Export",
      "Email Support",
    ],
    buttonText: "Start for Free",
    buttonStyle: "bg-gray-800 hover:bg-gray-700 text-white",
  },
  {
    name: "Professional",
    price: "$49/month",
    description:
      "Ideal for wedding planners, event organizers, and small venues that need advanced features.",
    features: [
      "Unlimited Guests",
      "AI-Optimized Seating with Constraints",
      "Family Grouping from Excel Upload",
      "VIP Priority & Dance Floor Proximity Settings",
      "Interactive Drag & Drop Map",
      "PDF + Excel Export Options",
      "Email + Chat Support",
    ],
    buttonText: "Upgrade to Pro",
    buttonStyle: "bg-[#845331] hover:bg-[#845331]/80 text-white",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "Custom Pricing",
    description:
      "Tailored solution for large venues, corporations, and multi-event organizers.",
    features: [
      "Multi-User Business Accounts",
      "Advanced Role-Based Permissions",
      "Custom Branding & White Label Option",
      "API Access for Integration",
      "Workflow Automation",
      "Priority Support with Dedicated Manager",
    ],
    buttonText: "Talk to Sales",
    buttonStyle:
      "border border-[#845331] text-[#845331] hover:bg-[#845331] hover:text-white",
  },
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section className="w-full py-16 px-4 bg-white">
      {/* Heading */}
      <div className="max-w-7xl mx-auto text-center mb-10 px-2 sm:px-6">
        <h2 className="uppercase text-xl sm:text-2xl text-[#845331] font-bold mb-2">
          Our Pricing
        </h2>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl dm-serif-font text-black leading-tight">
          Simple Plans for Smarter Seating
        </h2>
        <p className="text-gray-500 mt-4 max-w-2xl mx-auto font-sans text-sm sm:text-base">
          Choose the perfect plan for your event whether you’re hosting a private party, managing weddings, 
          or organizing large-scale corporate events. Our smart seating plans scale to meet your needs.
        </p>

        {/* Billing toggle */}
        <div className="mt-6 inline-flex bg-[#845331] font-sans text-white rounded-full overflow-hidden p-1">
          {/* Annual Button */}
          <button
            className={`px-4 sm:px-6 py-2 transition rounded-full cursor-pointer text-sm sm:text-base ${
              isAnnual ? "bg-white text-gray-700" : "bg-[#845331] text-white"
            }`}
            onClick={() => setIsAnnual(true)}
          >
            Bill annually{" "}
            <span className="text-green-700 font-semibold">15% OFF</span>
          </button>

          {/* Monthly Button */}
          <button
            className={`px-4 sm:px-6 py-2 transition rounded-full cursor-pointer text-sm sm:text-base ${
              !isAnnual ? "bg-white text-gray-700" : "bg-[#845331] text-white"
            }`}
            onClick={() => setIsAnnual(false)}
          >
            Bill monthly
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`bg-white rounded-xl p-6 flex flex-col relative ${
              plan.highlighted
                ? "border-2 border-[#845331] shadow-lg shadow-[#845331]/30"
                : "border-2 border-gray-200 hover:border-gray-400 transition duration-300"
            }`}
          >
            {/* Badge */}
            {plan.badge && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#845331] text-white text-xs sm:text-sm px-3 sm:px-4 py-1 rounded-full">
                {plan.badge}
              </span>
            )}

            {/* Name & Price */}
            <h3 className="text-lg sm:text-xl font-semibold mb-2">{plan.name}</h3>
            <p className="text-2xl sm:text-3xl dm-serif-font mb-2">{plan.price}</p>
            <p className="text-gray-400 text-sm sm:text-base mb-6">{plan.description}</p>

            {/* Features */}
            <ul className="space-y-3 text-sm sm:text-base flex-1 font-sans">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <FaCheck className="text-green-500 text-lg mr-2 mt-1 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {/* Button */}
            <button
              className={`mt-6 py-2 px-4 cursor-pointer rounded-lg transition font-sans text-sm sm:text-base ${plan.buttonStyle}`}
            >
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>

      {/* Footer text */}
      <p className="text-gray-500 text-center mt-8 text-xs sm:text-sm md:text-base font-sans">
        Looking for a custom seating solution or event management integration?{" "}
        <a href="#" className="text-[#845331] hover:underline">
          Talk to Sales
        </a>
      </p>
    </section>
  );
}
