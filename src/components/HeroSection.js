import { Urbanist } from "next/font/google";
import { Figtree } from "next/font/google";
import Image from "next/image";
import mobileImg from "../../public/Influe_mobile_mockup_3 2.svg";

const urbanist = Urbanist({ subsets: ["latin"] });
const figtree = Figtree({ subsets: ["latin"] });

const features = [
  "Start growing your influence right away—no waiting required!",
  "Create viral TikToks and Reels step by step with easy-to-follow lessons",
  "Use a Personal AI Worker to boost your content",
  "Learn from expert-led courses designed for aspiring influencers",
];

function HeroSection() {
  return (
    <div className="text-center md:text-left">
      <h1
        className={`font-bold leading-tight ${urbanist.className} text-white text-2xl md:text-3xl lg:text-[35px]`}
      >
        Want to Turn Social Media Into a Profitable Career?
      </h1>
      <p
        className={`${urbanist.className} text-[#00E7F9] text-2xl md:text-3xl lg:text-[35px] font-bold leading-tight mt-2 md:mt-0`}
        style={{
          textShadow: "0 4px 4px #FC004E",
        }}
      >
        Discover your way to success with Fametonic:
      </p>
    </div>
  );
}
// components/FeaturesList.js
function FeaturesList() {
  return (
    <div className="mt-6 md:mt-4 space-y-3 md:space-y-[13px]">
      {features.map((feature, index) => (
        <div
          key={index}
          className={`flex gap-[10px] items-start md:items-center text-white text-sm md:text-base leading-[20px] md:leading-[22px] font-semibold ${figtree.className}`}
        >
          <span className="text-lg md:text-[22px] font-medium mt-0.5 md:mt-0">
            ✨
          </span>
          <p>{feature}</p>
        </div>
      ))}
    </div>
  );
}

// components/CTAButton.js
function CTAButton() {
  return (
    <div className="mt-6 md:mt-[30px] w-full md:max-w-[313px]">
      <button
        className={`flex items-center gap-[10px] py-3 md:py-2 px-8 md:px-10 text-white text-lg md:text-[20px] w-full justify-center font-bold leading-normal ${figtree.className}`}
        style={{
          borderRadius: "10px",
          background: "#FC004E",
          boxShadow: "2px 2px 10px 0 #00E7F9",
        }}
      >
        GET STARTED{" "}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="8"
          height="14"
          viewBox="0 0 8 14"
          fill="none"
        >
          <path
            d="M7.19238 6.26465C7.60266 6.67918 7.60225 7.33287 7.19141 7.74707L2.29102 12.6875C1.87768 13.1039 1.22189 13.104 0.808594 12.6875C0.607463 12.4847 0.50002 12.2157 0.5 11.9512L0.5 11.7451L0.538086 11.707C0.551454 11.6485 0.568204 11.5907 0.591797 11.5352C0.644657 11.4108 0.722379 11.2983 0.819336 11.2041L4.97949 7L0.818359 2.7959L0.819336 2.79492C0.408805 2.3804 0.4084 1.72679 0.819336 1.3125C1.23271 0.895833 1.88939 0.895784 2.30273 1.3125L2.30273 1.31348L7.19238 6.26465Z"
            fill="white"
            stroke="white"
          />
        </svg>
      </button>
      <p
        className={`mt-2 md:mt-[10px] ${figtree.className} text-white text-xs md:text-[12px] text-center leading-4`}
      >
        1-minute quiz for personalized insights
      </p>
    </div>
  );
}

// components/TermsSection.js
function TermsSection() {
  return (
    <div
      className={`mt-6 md:mt-[30px] space-y-2 md:space-y-3 text-center md:text-left`}
    >
      <p
        className={`${figtree.className} text-xs md:text-[12px] font-medium text-[#ABABAB] leading-normal`}
      >
        By clicking "Get Started", you agree with Terms and Conditions, Privacy
        Policy, Subscription Terms
      </p>
      <p
        className={`${figtree.className} text-[10px] font-medium text-[#ABABAB] leading-normal`}
      >
        Fametonic 2024. All Rights Reserved.
      </p>
    </div>
  );
}

export default function LeftContent() {
  return (
    <div className="w-full md:max-w-[516px] relative z-50 px-4 md:px-0">
      <HeroSection />
      <FeaturesList />
      <CTAButton />
      <TermsSection />
    </div>
  );
}
