import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import heroVideo from '../assets/videos/Video1.mp4';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(1);
  const totalSlides = 6;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev >= totalSlides ? 1 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center justify-center min-h-screen text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-5xl bg-black/45 border border-white/10 rounded-[40px] px-6 sm:px-12 py-12 sm:py-16 backdrop-blur-lg shadow-[0_30px_120px_rgba(0,0,0,0.45)]"
          >
            <motion.h1
              className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-9xlfont-bold mb-4 sm:mb-6 tracking-tight text-white uppercase"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              VYOMGARUD
            </motion.h1>

            <motion.p
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 mb-8 sm:mb-12 font-light tracking-wide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Welcome to Advanced UAV Systems
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.a
                href="#contact"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-orange text-white font-semibold text-sm sm:text-base rounded-[14px] hover:bg-orange/90 transition-colors shadow-[0_15px_30px_rgba(255,123,0,0.35)]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.a>

              <motion.a
                href="#products"
                className="px-6 sm:px-8 py-3 sm:py-4 border border-white/60 text-white font-semibold text-sm sm:text-base rounded-[14px] hover:bg-white hover:text-charcoal transition-colors bg-white/5 backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Products
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator - Right Side */}
        <div className="absolute right-4 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col items-center gap-2">
          {Array.from({ length: 3 }, (_, i) => {
            const slideNum = currentSlide + i;
            const displayNum = slideNum > totalSlides ? slideNum - totalSlides : slideNum;
            const isActive = i === 0;
            
            return (
              <motion.div
                key={i}
                className="flex flex-col items-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                {i > 0 && (
                  <div className="w-px h-4 sm:h-6 bg-white/30 mb-2"></div>
                )}
                <motion.span
                  className={`text-white font-light ${
                    isActive ? 'text-lg sm:text-xl md:text-2xl' : 'text-sm sm:text-base md:text-lg opacity-60'
                  }`}
                  animate={{ scale: isActive ? 1.1 : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {String(displayNum).padStart(2, '0')}
                </motion.span>
              </motion.div>
            );
          })}
        </div>

        {/* Scroll Indicator - Bottom (Mobile) */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 md:hidden"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-white rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
