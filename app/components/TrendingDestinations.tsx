import Image from "next/image";
import React from "react";

const TrendingDestinations = () => {
  return (
    <section>
      <div className="relative -mt-[100px] w-full rounded-t-[100px]">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="flex items-center justify-between pt-40">
            <h1 className="text-3xl font-bold">Trending Destinations</h1>
            <p className="text-sm text-gray-500">See All Destinations</p>
          </div>
          <div className="grid grid-cols-4 gap-4 mt-8">
            <div className="relative h-[220px] bg-gray-300 rounded-lg overflow-hidden">
              <Image
                src="/destination1.png"
                alt="main"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
              <p className="absolute bottom-2 left-2 text-white font-medium text-lg">
                Bali, Indonesia
              </p>
            </div>
            <div className="col-span-2 relative h-[220px] bg-gray-300 rounded-lg overflow-hidden">
              <Image
                src="/destination4.png"
                alt="secondary"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
              <p className="absolute bottom-2 left-2 text-white font-medium text-lg">
                Bali, Indonesia
              </p>
            </div>
            <div className="row-span-2 relative bg-gray-300 rounded-lg overflow-hidden">
              <Image
                src="/destination.png"
                alt="tertiary"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
              <p className="absolute bottom-2 left-2 text-white font-medium text-lg">
                City Tours
              </p>
            </div>
            <div className="relative bg-gray-300 rounded-lg overflow-hidden">
              <Image
                src="/destination6.png"
                alt="tertiary"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
              <p className="absolute bottom-2 left-2 text-white font-medium text-lg">
                Bali, Indonesia
              </p>
            </div>
            <div className="relative h-[220px] bg-gray-300 rounded-lg overflow-hidden">
              <Image
                src="/destination3.png"
                alt="tertiary"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
              <p className="absolute bottom-2 left-2 text-white font-medium text-lg">
                Bali, Indonesia
              </p>
            </div>
            <div className="relative h-[220px] bg-gray-300 rounded-lg overflow-hidden">
              <Image
                src="/destination5.png"
                alt="tertiary"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
              <p className="absolute bottom-2 left-2 text-white font-medium text-lg">
                Bali, Indonesia
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingDestinations;
