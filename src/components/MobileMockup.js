import Image from "next/image";
import mobileImg from "../../public/Influe_mobile_mockup_3 2.svg";

export default function MobileMockup() {
  return (
    <div className="relative md:absolute md:top-0 md:right-[-101px] lg:right-[-101px] flex justify-center md:justify-start">
      <Image
        src={mobileImg}
        alt="Mobile App Mockup"
        className="max-w-[666px] max-h-[679px] max-[768px]:max-w-full max-[768px]:max-h-full object-contain"
        priority
        sizes="(max-width: 768px) 280px, (max-width: 1024px) 400px, 666px"
      />
    </div>
  );
}
