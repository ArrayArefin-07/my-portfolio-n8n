"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { urlFor } from "@/lib/sanity";
import Link from "next/link";

interface Project {
  title: string;
  slug: string;
  mainImage: any;
  category?: string;
}

export const Carousel3D = ({ items }: { items: Project[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // অটো-প্লে ফিচার (ঐচ্ছিক, চাইলে কমেন্ট আউট করতে পারেন)
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  // কার্ডের পজিশন ক্যালকুলেশন
  const getCardStyle = (index: number) => {
    const diff = (index - currentIndex + items.length) % items.length;
    
    // Active Card (Center)
    if (diff === 0) {
      return {
        zIndex: 10,
        x: 0,
        scale: 1,
        rotateY: 0,
        opacity: 1,
        filter: "blur(0px)",
      };
    }
    
    // Next Card (Right)
    if (diff === 1 || diff === -items.length + 1) {
      return {
        zIndex: 5,
        x: 180, // ডানদিকে সরাবে
        scale: 0.85,
        rotateY: -15, // হালকা বাঁকানো
        opacity: 0.6,
        filter: "blur(2px)",
      };
    }

    // Previous Card (Left)
    if (diff === items.length - 1 || diff === -1) {
      return {
        zIndex: 5,
        x: -180, // বামদিকে সরাবে
        scale: 0.85,
        rotateY: 15, // হালকা বাঁকানো
        opacity: 0.6,
        filter: "blur(2px)",
      };
    }

    // Hidden Cards
    return {
      zIndex: 0,
      x: 0,
      scale: 0.5,
      opacity: 0,
      rotateY: 0,
      filter: "blur(10px)",
    };
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="relative h-[600px] w-full flex flex-col items-center justify-center overflow-hidden py-10 perspective-1000">
      
      {/* 3D Container */}
      <div className="relative w-full max-w-4xl h-[400px] flex justify-center items-center perspective-1000">
        <AnimatePresence>
          {items.map((item, index) => {
            const style = getCardStyle(index);
            // আমরা শুধু ৩টা কার্ড রেন্ডার করব পারফরমেন্সের জন্য
            const isVisible = style.opacity > 0;

            return isVisible ? (
              <motion.div
                key={item.slug}
                className="absolute w-[350px] md:w-[500px] h-[300px] md:h-[350px] rounded-3xl overflow-hidden border border-gray-700/50 shadow-2xl bg-[#1a1d24] cursor-pointer"
                initial={false}
                animate={style}
                transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                onClick={() => setCurrentIndex(index)}
              >
                {/* Image */}
                {item.mainImage && (
                  <Image
                    src={urlFor(item.mainImage).width(800).url()}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                )}
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={index === currentIndex ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="px-3 py-1 bg-red-500/20 text-red-400 text-xs font-bold rounded-full border border-red-500/30 uppercase tracking-wider mb-2 inline-block">
                      Featured Automation
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <Link 
                      href={`/project/${item.slug}`}
                      className="inline-flex items-center text-sm font-medium text-gray-300 hover:text-white transition-colors"
                    >
                      View Case Study <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            ) : null;
          })}
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="flex gap-4 mt-8 z-20">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full bg-gray-800/50 hover:bg-white/10 border border-gray-700 text-white transition-all backdrop-blur-sm"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button
          onClick={handleNext}
          className="p-3 rounded-full bg-gray-800/50 hover:bg-white/10 border border-gray-700 text-white transition-all backdrop-blur-sm"
        >
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};