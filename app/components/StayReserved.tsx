import Image from "next/image";
import React from "react";

const StayReserved = () => {
  return (
    <section>
      <div className="w-full">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between pt-20">
            <div className="flex flex-col">
              <h1 className="text-3xl font-bold">Picked by Travila</h1>
              <p className="text-sm text-gray-500">
                Quality as judged by customers. Book at the ideal price!
              </p>
            </div>
            <p className="text-sm text-gray-500">View More</p>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-8 bg-[#e3f0ff] rounded-lg p-6">
            <div className="row-span-3 relative bg-gray-300 rounded-lg overflow-hidden">
              <Image
                src="/Container.png"
                alt="main"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
              <h2 className="absolute bottom-4 left-4 text-white text-center font-medium text-lg">
                The Venetian and The Palazzo - Las Vegas, USA
              </h2>
              <p className="absolute bottom-2 left-2 text-white text-center text-sm">
                8 Resort. 24 rooms
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-[170px] h-[150px] bg-gray-300 rounded-lg overflow-hidden">
                <Image
                  src="/Container1.png"
                  alt="secondary"
                  fill
                  className="object-cover"
                />
                {/* <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" /> */}
              </div>
              <div>
                <h3 className="text-lg font-bold">
                  The Burj Al Arab Dubai, UAE
                </h3>
                <p className="text-sm text-gray-500">8 Resort. 24 rooms</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-[170px] h-[150px] bg-gray-300 rounded-lg overflow-hidden">
                <Image
                  src="/Container2.png"
                  alt="secondary"
                  fill
                  className="object-cover"
                />
                {/* <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" /> */}
              </div>
              <div>
                <h3 className="text-lg font-bold">
                  The Burj Al Arab Dubai, UAE
                </h3>
                <p className="text-sm text-gray-500">8 Resort. 24 rooms</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-[170px] h-[150px] bg-gray-300 rounded-lg overflow-hidden">
                <Image
                  src="/Container3.png"
                  alt="secondary"
                  fill
                  className="object-cover"
                />
                {/* <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" /> */}
              </div>
              <div>
                <h3 className="text-lg font-bold">
                  The Burj Al Arab Dubai, UAE
                </h3>
                <p className="text-sm text-gray-500">8 Resort. 24 rooms</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StayReserved;
