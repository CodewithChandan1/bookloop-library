import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Variants } from "framer-motion";
// Types
interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
}

// Mock testimonials data
const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ronald Richards",
    role: "Satisfied Customer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ronald",
    content:
      "This service exceeded my expectations! It's user-friendly, reliable, and has made my daily routine so much easier. I've recommended it to friends and family, and they love it too!",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Business Owner",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    content:
      "Absolutely fantastic! The attention to detail and customer service is unparalleled. This has transformed how we operate our business. Highly recommended to anyone looking for quality service.",
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "Tech Enthusiast",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    content:
      "I've tried many similar services, but this one stands out from the rest. The interface is intuitive, the features are robust, and the support team is always there when you need them.",
  },
  {
    id: 4,
    name: "Emily Davis",
    role: "Marketing Director",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    content:
      "This has been a game-changer for our team! The seamless integration and powerful features have boosted our productivity significantly. Worth every penny!",
  },
  {
    id: 5,
    name: "David Martinez",
    role: "Freelance Designer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    content:
      "Clean, efficient, and exactly what I needed. The design is beautiful and the functionality is top-notch. I can't imagine my workflow without it now.",
  },
];

const PAPER_BG =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFoOtd7ZxNZiXuKkwNhH5dfoJ-HLK4cIy45pl4y9SI-uIC7dSoDqQ_xJiic7nixg2ufqo&usqp=CAU";

const TestimonialSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);

  const handlePrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const handleDotClick = (index: number) => {
    if (index === currentIndex) return;
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const currentTestimonial = testimonials[currentIndex];

  // Framer Motion Variants
  const cardVariants: Variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? 45 : -45,
      transition: {
        duration: 0.5,
      },
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? -45 : 45,
      transition: {
        duration: 0.4,
        ease: "easeInOut",
      },
    }),
  };

  const headerVariants: Variants = {
    hidden: {
      opacity: 0,
      y: -50,
      transition: {
        duration: 0.6,
      },
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
      },
    },
  };

  const buttonVariants: Variants = {
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
    tap: {
      scale: 0.95,
      transition: {
        duration: 0.1,
      },
    },
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 relative overflow-hidden">
      <svg className="absolute w-0 h-0">
        <defs>
          <filter id="torn-paper">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04"
              numOctaves="5"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="8"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Overlay for better contrast */}
      <div className="absolute inset-0 Featured Books" />
{/* bg-gradient-to-br from-slate-100/30 via-transparent to-slate-100/30 */}
      {/* Decorative Quote Marks */}
      <motion.div
        className="absolute top-20 left-10 opacity-10 z-0"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <Quote className="w-32 h-32 text-slate-700" />
      </motion.div>
      <motion.div
        className="absolute bottom-20 right-10 opacity-10 rotate-180 z-0"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
      >
        <Quote className="w-32 h-32 text-slate-700" />
      </motion.div>

      <div className="max-w-5xl w-full relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          variants={headerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="inline-block">
            <div
              className="px-8 py-4  bg-[#f9fafc]"
              style={{
                backgroundImage: `url(${PAPER_BG})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                Know more about us from experts
              </h2>
            </div>
          </div>
        </motion.div>

        {/* Testimonial Card Container */}
        <div className="relative flex items-center justify-center">
          <motion.div
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="absolute left-0 z-50"
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePrevious}
              className="w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-2xl border border-slate-200 backdrop-blur-sm"
            >
              <ChevronLeft className="w-6 h-6 text-slate-700" />
            </Button>
          </motion.div>

          {/* Testimonial Cards Stack */}
          <div className="relative w-full max-w-4xl mx-16">
            <motion.div
              className="absolute -right-12 top-8 bottom-8 w-24 transform rotate-6 z-0"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 0.4, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div
                className="w-full h-full shadow-2xl"
                style={{
                //   backgroundImage: `url(${PAPER_BG})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  filter:
                    "url(#torn-paper) drop-shadow(0 10px 20px rgb(0 0 0 / 0.1))",
                  WebkitFilter:
                    "url(#torn-paper) drop-shadow(0 10px 20px rgb(0 0 0 / 0.1))",
                }}
              />
            </motion.div>

            <motion.div
              className="absolute -left-16 top-12 bottom-12 w-28 transform -rotate-5 z-0"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 0.5, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div
                className="w-full h-full shadow-2xl"
                style={{
                //   backgroundImage: `url(${PAPER_BG})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  filter:
                    "url(#torn-paper) drop-shadow(0 10px 20px rgb(0 0 0 / 0.12))",
                  WebkitFilter:
                    "url(#torn-paper) drop-shadow(0 10px 20px rgb(0 0 0 / 0.12))",
                }}
              />
            </motion.div>

            <motion.div
              className="absolute right-8 top-4 bottom-4 left-1/2 transform rotate-3 z-0"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 0.6, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div
                className="w-full h-full shadow-2xl"
                style={{
                //   backgroundImage: `url(${PAPER_BG})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  filter:
                    "url(#torn-paper) drop-shadow(0 15px 25px rgb(0 0 0 / 0.15))",
                  WebkitFilter:
                    "url(#torn-paper) drop-shadow(0 15px 25px rgb(0 0 0 / 0.15))",
                }}
              />
            </motion.div>

            <motion.div
              className="absolute left-6 top-6 bottom-6 right-1/2 transform -rotate-2 z-0"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 0.7, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div
                className="w-full h-full shadow-2xl"
                style={{
                //   backgroundImage: `url(${PAPER_BG})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  filter:
                    "url(#torn-paper) drop-shadow(0 15px 25px rgb(0 0 0 / 0.18))",
                  WebkitFilter:
                    "url(#torn-paper) drop-shadow(0 15px 25px rgb(0 0 0 / 0.18))",
                }}
              />
            </motion.div>

            <div className="relative z-10" style={{ perspective: "1500px" }}>
           
              {/* Primary Card - Centered and Fully Visible */}
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={cardVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="relative p-12 md:p-24 bg-white mx-auto"
                  style={{
                    // backgroundImage: `url(${PAPER_BG})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    transformStyle: "preserve-3d",
                    filter:
                      "url(#torn-paper) drop-shadow(0 30px 60px rgb(0 0 0 / 0.35))",
                    WebkitFilter:
                      "url(#torn-paper) drop-shadow(0 30px 60px rgb(0 0 0 / 0.35))",
                  }}
                >
                  {/* Content - Main Focus */}
                  <div className="space-y-7 text-center relative z-10">
                    {/* Avatar - Prominent */}
                    <motion.div
                      className="flex justify-center"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 15,
                        delay: 0.25,
                      }}
                    >
                      <div className="relative">
                        <Avatar className="w-36 h-36 border-[6px] border-white shadow-2xl ring-4 ring-slate-300/50">
                          <AvatarImage
                            src={currentTestimonial.avatar}
                            alt={currentTestimonial.name}
                          />
                          <AvatarFallback className="text-3xl font-bold bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                            {currentTestimonial.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        {/* Decorative ring around avatar */}
                        <div className="absolute inset-0 rounded-full border-2 border-slate-200/50 scale-110" />
                      </div>
                    </motion.div>

                    {/* Name - Bold and Prominent */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35, duration: 0.6 }}
                    >
                      <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 tracking-tight">
                        {currentTestimonial.name}
                      </h3>
                      <p className="text-slate-500 font-semibold text-lg uppercase tracking-wide">
                        {currentTestimonial.role}
                      </p>
                    </motion.div>

                    {/* Decorative Separator */}
                    <motion.div
                      className="flex justify-center"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.45, duration: 0.6 }}
                    >
                      <div className="w-24 h-1 bg-gradient-to-r from-transparent via-slate-300 to-transparent rounded-full" />
                    </motion.div>

                    {/* Testimonial Content - Main Focus */}
                    <motion.div
                      initial={{ opacity: 0, y: 25 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                    >
                      <p className="text-slate-700 text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto font-normal italic relative">
                        <span className="absolute -left-6 -top-4 text-6xl text-slate-300 font-serif leading-none">
                          "
                        </span>
                        {currentTestimonial.content}
                        <span className="absolute -right-6 -bottom-8 text-6xl text-slate-300 font-serif leading-none">
                          "
                        </span>
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Next Button - Increased z-index */}
          <motion.div
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="absolute right-0 z-50" // Added z-50 here
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-2xl border border-slate-200 backdrop-blur-sm"
            >
              <ChevronRight className="w-6 h-6 text-slate-700" />
            </Button>
          </motion.div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-12">
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`rounded-full ${
                index === currentIndex
                  ? "bg-slate-600"
                  : "bg-slate-300 hover:bg-slate-400"
              }`}
              animate={{
                width: index === currentIndex ? 32 : 12,
                height: 12,
              }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialSection;
