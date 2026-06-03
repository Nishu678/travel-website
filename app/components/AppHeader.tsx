import Image from "next/image";
import Link from "next/link";

const AppHeader = () => {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="max-w-6xl mx-auto w-full px-6 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <Link href="/">
            <Image src="/logo1.png" alt="logo" width={120} height={100} />
          </Link>
        </div>

        <div className="flex items-center gap-8">
          <Link href="/" className="hover:text-orange-400 text-white">
            Home
          </Link>
          <Link href="/" className="hover:text-orange-400 text-white">
            Destinations
          </Link>
          <Link href="/" className="hover:text-orange-400 text-white">
            Activities
          </Link>
          <Link href="/" className="hover:text-orange-400 text-white">
            Contact
          </Link>
          <Link href="/" className="hover:text-orange-400 text-white">
            Log In
          </Link>
          <button className="bg-white px-5 py-1 rounded-full cursor-pointer hover:bg-orange-500">
            Book Now
          </button>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
