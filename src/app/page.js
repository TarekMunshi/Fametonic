import Header from "@/components/Header";
import LeftContent from "@/components/HeroSection";
import MobileMockup from "@/components/MobileMockup";
import SaleBanner from "@/components/SaleBanner";

export default function Home() {
  return (
    <div className="bg-black h-dvh text-white overflow-hidden relative">
      <SaleBanner />
      <div className="max-md:absolute z-50 w-full">
        <Header />
      </div>
      <main className="md:!py-[57px] max-md:pb-10 max-w-[1018px] mx-auto max-[1024px]:px-6 max-[768px]:px-0 md:!relative">
        <div className="max-[768px]:block hidden">
          <MobileMockup />
        </div>
        <LeftContent />
        <div className="max-[768px]:hidden ">
          <MobileMockup />
        </div>
      </main>
    </div>
  );
}
