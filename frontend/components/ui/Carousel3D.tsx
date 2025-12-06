"use client";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

// ডামি ডাটা (পরে আমরা Sanity থেকে আনবো)
const items = [
  { id: 1, title: "Lead Gen Bot", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop" },
  { id: 2, title: "CRM Automation", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" },
  { id: 3, title: "AI Agent", img: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=2095&auto=format&fit=crop" },
  { id: 4, title: "Email Nurture", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop" },
];

export const Carousel3D = () => {
  const x = useMotionValue(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  // অটো রোটেট লজিক
  useEffect(() => {
    const controls = animate(x, -currentIndex * 300, {
      type: "spring",
      stiffness: 150,
      damping: 20,
    });
    return controls.stop;
  }, [currentIndex, x]);

  const handleDragEnd = (_: any, info: any) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;

    if (offset < -100 || velocity < -500) {
      setCurrentIndex((prev) => Math.min(prev + 1, items.length - 1));
    } else if (offset > 100 || velocity > 500) {
      setCurrentIndex((prev) => Math.max(prev - 1, 0));
    }
  };

  return (
    <div className="relative h-[500px] w-full flex items-center justify-center overflow-hidden perspective-1000">
      
      {/* 3D Container */}
      <motion.div
        className="flex gap-10 cursor-grab active:cursor-grabbing"
        style={{ x, perspective: 1000 }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={handleDragEnd}
      >
        {items.map((item, index) => {
          return (
            <Card key={item.id} item={item} index={index} currentIndex={currentIndex} />
          );
        })}
      </motion.div>

      {/* Navigation Dots */}
      <div className="absolute bottom-10 flex gap-2">
        {items.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-3 h-3 rounded-full transition-colors ${
              idx === currentIndex ? "bg-red-500" : "bg-gray-600"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

// কার্ড কম্পোনেন্ট (আলাদা ফাইলে বা এখানেই রাখতে পারেন)
const Card = ({ item, index, currentIndex }: any) => {
  const isSelected = index === currentIndex;
  
  return (
    <motion.div
      className={`relative w-[300px] h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-gray-800 bg-gray-900 shrink-0`}
      animate={{
        scale: isSelected ? 1.1 : 0.85,
        rotateY: isSelected ? 0 : index < currentIndex ? 15 : -15, // 3D Rotation Effect
        opacity: isSelected ? 1 : 0.5,
        zIndex: isSelected ? 10 : 0,
      }}
      transition={{ duration: 0.4 }}
    >
      <Image
        src={item.img}
        alt={item.title}
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/40 hover:bg-black/20 transition" />
      <div className="absolute bottom-4 left-4">
        <h3 className="text-xl font-bold text-white">{item.title}</h3>
      </div>
    </motion.div>
  );
};