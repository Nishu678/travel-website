import Image from "next/image";
import React from "react";

const Payment = () => {
  return (
    <section>
      <div className="w-full">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between pt-20">
            <div className="grid grid-cols-2 gap-4 mt-18">
              <div className="relative w-[220px] h-[220px] bg-gray-300 rounded-lg overflow-hidden">
                <Image
                  src="/Container4.png"
                  alt="main"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="relative w-[220px] h-[220px] translate-y-8 bg-gray-300 rounded-lg overflow-hidden">
                <Image
                  src="/Container5.png"
                  alt="secondary"
                  fill
                  className="object-cover"
                />
                {/* <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" /> */}
              </div>

              <div className="relative w-[220px] h-[220px] bg-gray-300 rounded-lg overflow-hidden">
                <Image
                  src="/Container6.png"
                  alt="secondary"
                  fill
                  className="object-cover"
                />
                {/* <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" /> */}
              </div>

              <div className="relative w-[220px] h-[220px] translate-y-8 bg-gray-300 rounded-lg overflow-hidden">
                <Image
                  src="/Container7.png"
                  alt="secondary"
                  fill
                  className="object-cover"
                />
                {/* <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" /> */}
              </div>
            </div>
            <div>
              {/* <Image
                src="/flight.png"
                alt="secondary"
                fill
                className="object-cover"
              /> */}

              <button className="px-4 py-2 bg-gray-100 rounded-full text-sm font-semibold">
                Easy Payment
              </button>
              <h1 className="text-3xl font-bold pt-4">
                We offer tours in a range of locations
              </h1>
              <p className="text-sm text-gray-500">
                Choose one style or create a package, fill your passports with
                adventures together.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-4 mb-4">
                <div className="flex items-center gap-1">
                  <span className="text-green-600">✓</span>
                  <p> Security Assurance</p>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-green-600">✓</span>
                  <p> Security Assurance</p>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-green-600">✓</span>
                  <p> Security Assurance</p>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-green-600">✓</span>
                  <p> Security Assurance</p>
                </div>
              </div>
              <p className="text-sm font-semibold">
                Payment is secure and safe
              </p>
              <div className="relative h-[60px] w-full mt-8">
                <Image
                  src="/Container8.png"
                  alt="secondary"
                  fill
                  className="object-cover "
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Payment;
