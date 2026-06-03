import Image from "next/image";
import Link from "next/link";

const AppFotter = () => {
  return (
    <footer>
      <div className="w-full">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-7 gap-2">
            <div className="col-span-2 space-y-4">
              <Link href="/">
                <Image src="/logo.png" alt="logo" width={120} height={100} />
              </Link>
              <p className="text-sm text-gray-500 mt-4">
                Dive into local recommendations for a truly authentic
                experience.
              </p>
              <p className="text-sm text-gray-500">@ Need help? Call us</p>
              <h3 className="text-lg font-bold text-orange-500">
                +1 234 567 890
              </h3>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">Company</h3>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>About Us</li>
                <li>Careers</li>
                <li>Blog</li>
                <li>Contact Us</li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold text-lg mb-2">Services</h3>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li>Tour Guide</li>
                <li>Tour Booking</li>
                <li>Hotel Booking</li>
                <li>Ticket Booking</li>
                <li>Rental Services</li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-semibold text-lg mb-2">Legal</h3>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li>Terms Of Service</li>
                <li>Privacy Policy</li>
                <li>Cookies Policy</li>
                <li>Data Processing</li>
                <li>Data Policy</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">Support</h3>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li>Forum Support</li>
                <li>Help Center</li>
                <li>How it works</li>
                <li>Security</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Newsletter</h3>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-full py-2 px-4 text-sm outline-none"
              />
              <button className="mt-4 px-4 py-1 bg-orange-500 text-white rounded-full font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-300 mt-8 pt-3 text-center text-sm text-gray-500">
          © 2026 Travel Website. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default AppFotter;
