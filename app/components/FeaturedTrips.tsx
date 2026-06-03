import { Clock, Heart, User } from "lucide-react";
import Image from "next/image";
import React from "react";

const FeaturedTrips = () => {
  return (
    <section>
      <div className="relative -mt-[100px] z-10 w-full bg-[#FEF7F4] pb-20 rounded-t-[100px]">
        <div className="flex items-center justify-start flex-col pt-40">
          <h1 className="text-3xl font-bold">Our Featured Tours</h1>
          <p className="text-sm text-gray-500">
            Favorite destinations based on customer reviews
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-10 max-w-6xl mx-auto place-items-center">
          <div className="w-full max-w-[350px] border border-gray-300 rounded-3xl bg-white overflow-hidden">
            <div className="relative h-[230px] rounded-t-3xl overflow-hidden">
              <Image
                src="/journey2.png"
                alt="featured1"
                fill
                className="object-cover"
              />
              <div className="px-4 py-1 text-yellow-600 text-sm bg-white rounded-full absolute top-4 left-4">
                Top Rated
              </div>
              <div>
                <Heart
                  size={25}
                  className="absolute top-4 right-4 rounded-full bg-white p-1"
                />
              </div>
              <div className="px-2 py-1 text-yellow-600 text-[11px] bg-white rounded-full absolute bottom-2 right-5 z-50 shadow-md">
                ⭐ 4.96(672 reviews)
              </div>
            </div>
            <div className="p-6 pt-5 bg-white rounded-t-3xl relative -mt-[20px] overflow-hidden">
              <h2 className="font-bold text-lg">
                Singapore Skylines: Urban Exploration
              </h2>
              <div className="flex gap-4 pt-1">
                <div className="flex items-center justify-center gap-1">
                  <Clock size={15} className="text-gray-500" />
                  <span className="font-sm text-gray-500">2 days 3 nights</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <User size={15} className="text-gray-500" />
                  <span className="font-sm text-gray-500">4-6 guest</span>
                </div>
              </div>
              <div className="flex justify-between pt-4">
                <div className="flex justify-center items-center gap-1">
                  <p className="font-bold text-lg">$48.25</p>
                  <span>/person</span>
                </div>
                <button className="bg-gray-100 font-semibold border border-gray-300 px-3 py-1 text-sm rounded-full cursor-pointer hover:bg-gray-200">
                  Book Now
                </button>
              </div>
            </div>
          </div>
          <div className="w-full max-w-[350px] border border-gray-300 rounded-3xl bg-white overflow-hidden">
            <div className="relative h-[230px] rounded-t-3xl overflow-hidden">
              <Image
                src="/journey3.png"
                alt="featured1"
                fill
                className="object-cover"
              />
              <div className="px-4 py-1 text-yellow-600 text-sm bg-white rounded-full absolute top-4 left-4">
                Top Rated
              </div>
              <div>
                <Heart
                  size={25}
                  className="absolute top-4 right-4 rounded-full bg-white p-1"
                />
              </div>
              <div className="px-2 py-1 text-yellow-600 text-[11px] bg-white rounded-full absolute bottom-2 right-5 z-50 shadow-md">
                ⭐ 4.96(672 reviews)
              </div>
            </div>
            <div className="p-6 pt-5 bg-white rounded-t-3xl relative -mt-[20px] overflow-hidden">
              <h2 className="font-bold text-lg">
                Singapore Skylines: Urban Exploration
              </h2>
              <div className="flex gap-4 pt-1">
                <div className="flex items-center justify-center gap-1">
                  <Clock size={15} className="text-gray-500" />
                  <span className="font-sm text-gray-500">2 days 3 nights</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <User size={15} className="text-gray-500" />
                  <span className="font-sm text-gray-500">4-6 guest</span>
                </div>
              </div>
              <div className="flex justify-between pt-4">
                <div className="flex justify-center items-center gap-1">
                  <p className="font-bold text-lg">$48.25</p>
                  <span>/person</span>
                </div>
                <button className="bg-gray-100 font-semibold border border-gray-300 px-3 py-1 text-sm rounded-full cursor-pointer hover:bg-gray-200">
                  Book Now
                </button>
              </div>
            </div>
          </div>
          <div className="w-full max-w-[350px] border border-gray-300 rounded-3xl bg-white overflow-hidden">
            <div className="relative h-[230px] rounded-t-3xl overflow-hidden">
              <Image
                src="/journey4.png"
                alt="featured1"
                fill
                className="object-cover"
              />
              <div className="px-4 py-1 text-yellow-600 text-sm bg-white rounded-full absolute top-4 left-4">
                Top Rated
              </div>
              <div>
                <Heart
                  size={25}
                  className="absolute top-4 right-4 rounded-full bg-white p-1"
                />
              </div>
              <div className="px-2 py-1 text-yellow-600 text-[11px] bg-white rounded-full absolute bottom-2 right-5 z-50 shadow-md">
                ⭐ 4.96(672 reviews)
              </div>
            </div>
            <div className="p-6 pt-5 bg-white rounded-t-3xl relative -mt-[20px] overflow-hidden">
              <h2 className="font-bold text-lg">
                Singapore Skylines: Urban Exploration
              </h2>
              <div className="flex gap-4 pt-1">
                <div className="flex items-center justify-center gap-1">
                  <Clock size={15} className="text-gray-500" />
                  <span className="font-sm text-gray-500">2 days 3 nights</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <User size={15} className="text-gray-500" />
                  <span className="font-sm text-gray-500">4-6 guest</span>
                </div>
              </div>
              <div className="flex justify-between pt-4">
                <div className="flex justify-center items-center gap-1">
                  <p className="font-bold text-lg">$48.25</p>
                  <span>/person</span>
                </div>
                <button className="bg-gray-100 font-semibold border border-gray-300 px-3 py-1 text-sm rounded-full cursor-pointer hover:bg-gray-200">
                  Book Now
                </button>
              </div>
            </div>
          </div>
          <div className="w-full max-w-[350px] border border-gray-300 rounded-3xl bg-white overflow-hidden">
            <div className="relative h-[230px] rounded-t-3xl overflow-hidden">
              <Image
                src="/journey2.png"
                alt="featured1"
                fill
                className="object-cover"
              />
              <div className="px-4 py-1 text-yellow-600 text-sm bg-white rounded-full absolute top-4 left-4">
                Top Rated
              </div>
              <div>
                <Heart
                  size={25}
                  className="absolute top-4 right-4 rounded-full bg-white p-1"
                />
              </div>
              <div className="px-2 py-1 text-yellow-600 text-[11px] bg-white rounded-full absolute bottom-2 right-5 z-50 shadow-md">
                ⭐ 4.96(672 reviews)
              </div>
            </div>
            <div className="p-6 pt-5 bg-white rounded-t-3xl relative -mt-[20px] overflow-hidden">
              <h2 className="font-bold text-lg">
                Singapore Skylines: Urban Exploration
              </h2>
              <div className="flex gap-4 pt-1">
                <div className="flex items-center justify-center gap-1">
                  <Clock size={15} className="text-gray-500" />
                  <span className="font-sm text-gray-500">2 days 3 nights</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <User size={15} className="text-gray-500" />
                  <span className="font-sm text-gray-500">4-6 guest</span>
                </div>
              </div>
              <div className="flex justify-between pt-4">
                <div className="flex justify-center items-center gap-1">
                  <p className="font-bold text-lg">$48.25</p>
                  <span>/person</span>
                </div>
                <button className="bg-gray-100 font-semibold border border-gray-300 px-3 py-1 text-sm rounded-full cursor-pointer hover:bg-gray-200">
                  Book Now
                </button>
              </div>
            </div>
          </div>
          <div className="w-full max-w-[350px] border border-gray-300 rounded-3xl bg-white overflow-hidden">
            <div className="relative h-[230px] rounded-t-3xl overflow-hidden">
              <Image
                src="/journey3.png"
                alt="featured1"
                fill
                className="object-cover"
              />
              <div className="px-4 py-1 text-yellow-600 text-sm bg-white rounded-full absolute top-4 left-4">
                Top Rated
              </div>
              <div>
                <Heart
                  size={25}
                  className="absolute top-4 right-4 rounded-full bg-white p-1"
                />
              </div>
              <div className="px-2 py-1 text-yellow-600 text-[11px] bg-white rounded-full absolute bottom-2 right-5 z-50 shadow-md">
                ⭐ 4.96(672 reviews)
              </div>
            </div>
            <div className="p-6 pt-5 bg-white rounded-t-3xl relative -mt-[20px] overflow-hidden">
              <h2 className="font-bold text-lg">
                Singapore Skylines: Urban Exploration
              </h2>
              <div className="flex gap-4 pt-1">
                <div className="flex items-center justify-center gap-1">
                  <Clock size={15} className="text-gray-500" />
                  <span className="font-sm text-gray-500">2 days 3 nights</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <User size={15} className="text-gray-500" />
                  <span className="font-sm text-gray-500">4-6 guest</span>
                </div>
              </div>
              <div className="flex justify-between pt-4">
                <div className="flex justify-center items-center gap-1">
                  <p className="font-bold text-lg">$48.25</p>
                  <span>/person</span>
                </div>
                <button className="bg-gray-100 font-semibold border border-gray-300 px-3 py-1 text-sm rounded-full cursor-pointer hover:bg-gray-200">
                  Book Now
                </button>
              </div>
            </div>
          </div>
          <div className="w-full max-w-[350px] border border-gray-300 rounded-3xl bg-white overflow-hidden">
            <div className="relative h-[230px] rounded-t-3xl overflow-hidden">
              <Image
                src="/journey4.png"
                alt="featured1"
                fill
                className="object-cover"
              />
              <div className="px-4 py-1 text-yellow-600 text-sm bg-white rounded-full absolute top-4 left-4">
                Top Rated
              </div>
              <div>
                <Heart
                  size={25}
                  className="absolute top-4 right-4 rounded-full bg-white p-1"
                />
              </div>
              <div className="px-2 py-1 text-yellow-600 text-[11px] bg-white rounded-full absolute bottom-2 right-5 z-50 shadow-md">
                ⭐ 4.96(672 reviews)
              </div>
            </div>
            <div className="p-6 pt-5 bg-white rounded-t-3xl relative -mt-[20px] overflow-hidden">
              <h2 className="font-bold text-lg">
                Singapore Skylines: Urban Exploration
              </h2>
              <div className="flex gap-4 pt-1">
                <div className="flex items-center justify-center gap-1">
                  <Clock size={15} className="text-gray-500" />
                  <span className="font-sm text-gray-500">2 days 3 nights</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <User size={15} className="text-gray-500" />
                  <span className="font-sm text-gray-500">4-6 guest</span>
                </div>
              </div>
              <div className="flex justify-between pt-4">
                <div className="flex justify-center items-center gap-1">
                  <p className="font-bold text-lg">$48.25</p>
                  <span>/person</span>
                </div>
                <button className="bg-gray-100 font-semibold border border-gray-300 px-3 py-1 text-sm rounded-full cursor-pointer hover:bg-gray-200">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTrips;
