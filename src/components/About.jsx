import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 20%'],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const translateY = useTransform(scrollYProgress, [0, 1], [60, 0]);

  const stats = [
    { value: '158,230+', label: 'KMS OF FLIGHT' },
    { value: '1,870+', label: 'UAVS MANUFACTURED' },
    { value: '25+', label: 'ONGOING PROJECTS' },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 md:py-32 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={sectionRef}
          style={{ opacity, y: translateY }}
          className="max-w-5xl mx-auto bg-black/60 border border-gray-800/80 rounded-[32px] p-6 sm:p-10 md:p-14 text-center shadow-[0_25px_80px_rgba(0,0,0,0.45)] backdrop-blur-md"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-8 tracking-tight">
            <span className="text-white">Mission</span>
            <span className="text-orange">.</span>
          </h2>

          <p className="text-base sm:text-lg md:text-2xl text-gray-300 leading-relaxed font-light max-w-4xl mx-auto">
            VyomGarud delivers cutting-edge unmanned aerial systems engineered for the most demanding operational environments.
            Our mission is to provide military-grade UAV solutions that combine precision engineering, advanced autonomy, and uncompromising reliability—ensuring mission success when it matters most.
          </p>

          <div className="mt-12 bg-black border border-gray-800/80 rounded-[28px] p-6 sm:p-10 md:p-12 shadow-inner relative overflow-hidden">
            <div className="absolute -right-20 -top-10 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-24 bottom-0 w-60 h-60 border border-white/5 rounded-full pointer-events-none" />

            <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center gap-3 sm:gap-4 py-6 rounded-[24px] border border-white/5 bg-gradient-to-b from-white/5 to-transparent"
                >
                  <span className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm md:text-base tracking-[0.3em] text-gray-400 uppercase">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

