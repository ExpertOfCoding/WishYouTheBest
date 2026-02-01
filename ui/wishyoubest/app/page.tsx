"use client";

import Image from "next/image";
import { SSS } from "../ui_components/SSS";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Julius_Sans_One } from "next/font/google";
import { Card, CardContent } from "@/components/ui/card";
import { Moon, Hand, Sparkles, ChevronDown } from "lucide-react";
import Navbar from "../ui_components/navBar";
import { motion, useAnimation } from "framer-motion";

const juliusSansOne = Julius_Sans_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-julius-sans-one",
});

const Cards = (props: { name: string; icon: React.ReactNode }) => {
  return (
    <Card className="border-white/30 flex-1 bg-transparent shadow-none text-white hover:bg-white/5 transition-all duration-500 cursor-pointer">
      <CardContent className="flex flex-col items-center justify-center">
        <div className="sm:mb-2 sm:p-2">{props.icon}</div>
        <h3
          className={`text-center text-sm sm:text-base md:text-lg ${juliusSansOne.className} tracking-wider`}
        >
          {props.name}
        </h3>
      </CardContent>
    </Card>
  );
};

export default function Home() {
  const target = useSearchParams().get("target");
  const [blur, setBlur] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    if (target?.toLowerCase() === "sss") {
      scrollToSection(1);
    }
  }, [target]);

  const scrollToSection = async (index: number) => {
    if (isScrolling) return;

    setIsScrolling(true);
    setCurrentSection(index);

    await controls.start({
      y: -index * window.innerHeight,
      transition: {
        duration: 1.2, // Süreyi buradan ayarla (saniye cinsinden)
        ease: [0.25, 0.1, 0.25, 1], // Easing fonksiyonu
      },
    });

    setIsScrolling(false);
  };

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isScrolling) return;

      e.preventDefault();

      if (e.deltaY > 0 && currentSection < 2) {
        scrollToSection(currentSection + 1);
      } else if (e.deltaY < 0 && currentSection > 0) {
        scrollToSection(currentSection - 1);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, [currentSection, isScrolling]);

  // Touch support
  const [touchStart, setTouchStart] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientY);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEnd = e.changedTouches[0].clientY;
    const diff = touchStart - touchEnd;

    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentSection < 2) {
        scrollToSection(currentSection + 1);
      } else if (diff < 0 && currentSection > 0) {
        scrollToSection(currentSection - 1);
      }
    }
  };

  return (
    <div
      className="h-screen overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Sabit Arka Plan */}
      <div
        style={{
          backgroundImage: "url('/images/noway.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        className="fixed inset-0 z-0"
      />
      <Navbar style={{ filter: blur ? "blur(2px)" : "blur(0px)" }} />

      {/* Scrollable Content */}
      <motion.div animate={controls} initial={{ y: 0 }}>
        {/* Hero Section */}
        <section className="h-screen flex flex-col items-center justify-center text-white relative">
          <div className="absolute inset-0 bg-black/30" />

          <div className="z-10 flex flex-col gap-4 w-full px-6 sm:px-12 md:px-20 lg:px-32 xl:px-40 max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-left z-10 transition duration-500 ease-in-out"
              style={{ filter: blur ? "blur(2px)" : "blur(0px)" }}
            >
              <h1
                className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl pb-2 sm:pb-3 md:pb-4 ${juliusSansOne.className} text-white [-webkit-text-stroke:1px_rgba(0,0,0,0.4)] sm:[-webkit-text-stroke:2px_rgba(0,0,0,0.4)]`}
              >
                Universe Of
              </h1>

              <h2
                className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl pb-2 sm:pb-3 md:pb-4 ${juliusSansOne.className} text-white [-webkit-text-stroke:1px_rgba(0,0,0,0.4)] sm:[-webkit-text-stroke:2px_rgba(0,0,0,0.4)]`}
              >
                Wishes
              </h2>

              <p className="text-sm sm:text-base md:text-lg lg:text-xl tracking-wide sm:tracking-widest [-webkit-text-stroke:1px_rgba(0,0,0,0.1)] sm:[-webkit-text-stroke:2px_rgba(0,0,0,0.1)]">
                Whisper your dreams to the Cosmos
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-2 sm:mt-4 mb-8"
            >
              <Button
                onMouseLeave={() => setBlur(false)}
                onMouseEnter={() => setBlur(true)}
                onTouchStart={() => setBlur(true)}
                onTouchEnd={() => setBlur(false)}
                id="make-a-wish-button"
                variant="outline"
                className={`ring-violet-700 ring-1 bg-white hover:bg-violet-50 z-10 text-gray-800 text-base sm:text-lg md:text-xl px-6 sm:px-8 py-2 sm:py-3 rounded-full ${juliusSansOne.className} transition-all duration-300 hover:ring-2 hover:ring-violet-600 hover:shadow-lg hover:shadow-violet-500/50`}
              >
                Make a Wish
              </Button>
            </motion.div>

            <div className="w-screen sm:w-1/2 absolute bottom-0 left-1/2 -translate-x-1/2 p-2 sm:p-0">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8 transition duration-500 ease-in-out"
                style={{ filter: blur ? "blur(2px)" : "blur(0px)" }}
              >
                <Cards
                  name="EXPLORE WISHES"
                  icon={
                    <Moon className="w-4 h-4 sm:w-6 sm:h-6 text-violet-300" />
                  }
                />
                <Cards
                  name="MY WISHES"
                  icon={
                    <Hand className="w-4 h-4 sm:w-6 sm:h-6 text-violet-300" />
                  }
                />
                <Cards
                  name="TOP WISHES"
                  icon={
                    <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 text-violet-300" />
                  }
                />
              </motion.div>
              <p className="text-center text-sm p-2 text-white opacity-40">
                @2026 Wish You The Best
              </p>
            </div>
          </div>

          <Image
            id="background-image"
            src="/images/Dandeliontrass.png"
            alt="Dandelion"
            width={700}
            height={700}
            priority
            className="transition duration-500 ease-in-out absolute bottom-0 left-1/2 -translate-x-1/2 object-cover z-0 w-[1000px] sm:w-[600px] md:w-[500px] lg:w-[650px] xl:w-[700px] h-auto opacity-35"
            style={{ filter: blur ? "blur(2px)" : "blur(0px)" }}
          />

          <motion.button
            onClick={() => scrollToSection(1)}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/70 hover:text-white transition-colors cursor-pointer"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-8 h-8 sm:w-10 sm:h-10" />
          </motion.button>
        </section>

        {/* SSS Section */}
        <section className="h-screen relative pt-16">
          <div className="absolute inset-0 bg-black/30 pointer-events-none" />
          <div className="relative z-10 h-full overflow-y-auto">
            <SSS className="" />
          </div>
        </section>

        {/* Üçüncü Sayfa */}
        <section className="h-screen relative pt-16">
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative z-10 h-full flex items-center justify-center">
            <h1 className="text-white text-6xl">Üçüncü Sayfa</h1>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
