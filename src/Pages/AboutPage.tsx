import { Suspense, lazy } from "react";
import { Flower } from "../Components/Stickers/Stickers";

const About = lazy(() => import("../Components/Projects/About"));

const AboutSkeleton = () => (
  <div className="min-h-[70vh] bg-[#0A0314] animate-pulse" />
);

const AboutPage = () => {
  return (
    <main className="bg-[#0A0314]">
      <Suspense fallback={<AboutSkeleton />}>
        <div className="relative">
          <h2 className="mt-[140px] mb-16 flex select-none items-end justify-center text-[17vw] font-bold leading-none tracking-tighter text-white xl:text-[250px]">
            Ibeneme
            <Flower className="mb-[0.14em] ml-[0.06em] w-[0.24em] text-[#FFD000]" />
          </h2>
        </div>

        <About />
      </Suspense>
    </main>
  );
};

export default AboutPage;
