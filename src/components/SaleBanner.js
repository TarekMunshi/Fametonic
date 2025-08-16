import { Figtree } from "next/font/google";

const figtree = Figtree({ subsets: ["latin"] });

export default function SaleBanner() {
  return (
    <div
      className="px-4 md:px-8 lg:px-[200px] py-[10px] space-x-[10px] text-center leading-tight"
      style={{
        background: "linear-gradient(90deg, #FC004E 0%, #10CBE0 100%)",
      }}
    >
      <span
        className={`text-[#00E7F9] ${figtree.className} text-sm md:text-lg lg:text-[22px] font-extrabold`}
      >
        🚀 FRESH BEGINNINGS SALE:
      </span>
      <span
        className={`text-white ${figtree.className} text-sm md:text-lg lg:text-[22px] font-bold`}
      >
        {" "}
        Extra 25% OFF, Limited Spots - start your journey today!
      </span>
    </div>
  );
}
