import Image from "next/image";
import AppHeader from "./AppHeader";
import { BookSearch, CalendarSearch, Search, TramFront } from "lucide-react";

const HeroSection = () => {
  return (
    <section>
      <div className="relative w-full h-[80vh]">
        <Image
          src="/main1.png"
          alt="main"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50 opacity-50" />
        <AppHeader />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-white">
            Search, compare and book 15,000+ multiday tours all over the world.
          </span>
          <h1 className="text-6xl font-bold text-white text-center max-w-2xl mt-4">
            Tours and Trip packages, Globally
          </h1>
        </div>
        <div className="absolute bottom-[65px] left-1/2 transform -translate-x-1/2 z-50 bg-white shadow-md py-4 px-4 rounded-full ">
          <div className="flex justify-center items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="rounded-full border border-gray-300 p-2">
                <BookSearch size={20} className="text-gray-500" />
              </div>
              <div>
                <p>Where</p>
                <p className="text-sm text-gray-500">Search Destinations</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="rounded-full border border-gray-300 p-2">
                <CalendarSearch size={20} className="text-gray-500" />
              </div>
              <div>
                <p>When</p>
                <p className="text-sm text-gray-500">February 05 ~ March 14</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="rounded-full border border-gray-300 p-2">
                <TramFront size={20} className="text-gray-500" />
              </div>
              <div>
                <p>Tour Type</p>
                <p className="text-sm text-gray-500">All tour</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div>
                <button className="bg-orange-500 px-5 py-2 rounded-full cursor-pointer hover:bg-orange-600 text-white flex items-center gap-2">
                  <Search size={18} />
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
