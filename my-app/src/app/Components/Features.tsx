
import FeatureCard from "./FeatureCard";

export default function Features() {
  const feature = [
    {
      title: "AI-Optimized Seating",
      photo: "/features/feature1.jpg",
      info: "Uses a hierarchical-graph algorithm to seat guests based on relationships, preferences, and constraints.",
    },
    {
      title: "Family Grouping from Excel",
      photo: "/features/feature2.jpg",
      info: "Upload your guest list; families stay together by default.",
    },
    {
      title: "Drag & Drop Map",
      photo: "/features/feature3.png",
      info: "Move guests and groups interactively.",
    },
    {
      title: "Smart Constraints",
      photo: "/features/feature4.jpg",
      info: "Set “must sit with” and “avoid seating with” rules.",
    },
    {
      title: "Natural Language Commands",
      photo: "/features/feature5.jpg",
      info: "Type instructions like “Move Cohen family closer to the dance floor.”",
    },
    {
      title: "Export Options",
      photo: "/features/feature6.jpg",
      info: "Generate seating charts in PDF or Excel instantly.",
    },
  ];

  return (
    <div className="w-full flex items-center justify-center pt-20 pb-20 bg-[#845331] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl w-full">
        <div className="text-center">
          <h2 className="uppercase text-xl sm:text-2xl text-yellow-500 font-bold mb-2">
            Our Features
          </h2>
          <h2 className="dm-serif-font text-4xl sm:text-5xl lg:text-6xl text-white">
            What we offer
          </h2>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {feature.map((item, index) => (
            <FeatureCard key={index} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}
