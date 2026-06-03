import Image from "next/image";
import React from "react";

const Subscribe = () => {
  return (
    <section>
      <div className="w-full">
        <div className="max-w-6xl mx-auto px-4 py-30">
          <div className="flex items-center justify-between bg-[#E3F0FF] rounded-3xl">
            <div className="w-[45%] p-10">
              <button className="px-4 py-2 bg-yellow-100  rounded-full text-sm font-semibold">
                Join our newsletter
              </button>
              <h3 className="text-2xl font-bold pt-4">
                Subscribe to see secret deals prices drop the moment you sign
                up!
              </h3>
              <div className="relative w-full max-w-md mt-6">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full py-3 pl-4 pr-32 rounded-full bg-white outline-none"
                />

                <button className="absolute right-1 top-1 bottom-1 px-6 bg-black text-white rounded-full">
                  Subscribe
                </button>
              </div>

              <p className="text-sm text-gray-500 mt-4">
                No ads. No trails. No commitments{" "}
              </p>
            </div>
            <div className="relative w-[50%] h-[350px] overflow-hidden rounded-r-3xl">
              <Image
                src="/subscribe.png"
                alt="secondary"
                fill
                className="object-cover "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Subscribe;
