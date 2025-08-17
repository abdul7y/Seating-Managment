
import Image from "next/image";
import { MdArrowOutward } from "react-icons/md";

interface FeatureCardProps {
  title: string;
  photo: string;
  info: string;
}

export default function FeatureCard({ title, photo, info }: FeatureCardProps) {
  return (
    <div className="w-full rounded-2xl bg-white group hover:scale-105 transition-all duration-300 ring-2 ring-yellow-500">
      
      <div className="relative h-48 sm:h-60">
        <Image
          src={photo}
          width={500}
          height={300}
          alt={title}
          className="object-cover rounded-t-2xl w-full h-full"
        />
        <div className="absolute inset-0 bg-black/40 rounded-t-2xl transition duration-300 backdrop-blur-sm group-hover:backdrop-blur-none"></div>
        <h3 className="absolute bottom-0 left-0 font-sans font-light text-white text-xl sm:text-2xl lg:text-3xl p-4">
          {title}
        </h3>
      </div>

      
      <div className="p-4 flex flex-col justify-between h-40 sm:h-56">
        <p className="text-gray-700 font-sans text-base sm:text-lg lg:text-xl mb-4">
          {info}
        </p>
        <div>
          <a
            href="#"
            className="flex items-center justify-center sm:justify-start w-full sm:w-40 font-semibold gap-1 px-4 py-2 hover:bg-white/10 text-[#845331] rounded-2xl border-2 border-[#845331] transition"
          >
            Read more <span className="text-lg sm:text-xl"><MdArrowOutward /></span>
          </a>
        </div>
      </div>
    </div>
  );
}
