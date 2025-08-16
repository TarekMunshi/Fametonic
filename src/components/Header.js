import Image from "next/image";
import { Figtree } from "next/font/google";
import logo from "../../public/logo.svg";

const figtree = Figtree({ subsets: ["latin"] });

export default function Header() {
  return (
    <header className="max-w-[1018px] mx-auto mt-4 md:mt-6 lg:mt-[35px] px-4 md:px-8 lg:px-0">
      <div className="flex items-start justify-between">
        <Image
          src={logo}
          alt="Fametonic Logo"
          className="w-[120px] h-[50px] md:w-[140px] md:h-[60px] lg:w-[173.12px] lg:h-[74px]"
          priority
          sizes="(max-width: 768px) 120px, (max-width: 1024px) 140px, 173px"
          style={{ maxWidth: "100%", height: "auto" }}
        />
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
          <button
            className={`text-[#A9A9A9] hover:text-white transition-colors ${figtree.className} font-semibold text-base lg:text-[18px]`}
          >
            About us
          </button>
          <button
            className={`text-[#A9A9A9] hover:text-white transition-colors ${figtree.className} font-semibold text-base lg:text-[18px]`}
          >
            Contact
          </button>
        </nav>
        <button className="md:hidden">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
