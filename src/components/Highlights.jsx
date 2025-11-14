import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const highlights = [
  {
    title: 'Military-Grade Reliability',
    description: 'Rigorous testing and certification ensure operational readiness in extreme conditions.'
  },
  {
    title: 'Advanced Autonomy',
    description: 'AI-driven systems enable independent mission execution with minimal human intervention.'
  },
  {
    title: 'Precision Engineering',
    description: 'Every component is designed and manufactured to exacting standards for optimal performance.'
  }
];

const Highlights = () => {
  return (
    <section id="highlights" className="py-16 sm:py-24 md:py-32 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-5xl mx-auto bg-black/60 border border-gray-800/70 rounded-[32px] p-6 sm:p-10 md:p-14 shadow-[0_30px_100px_rgba(0,0,0,0.4)]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-white">Highlights</span>
            <span className="text-orange">.</span>
          </motion.h2>

          <div className="space-y-6">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                className="relative flex flex-col sm:flex-row items-start gap-5 p-6 sm:p-8 rounded-[28px] border border-white/5 bg-gradient-to-r from-white/5 to-transparent hover:border-orange/60 transition-all duration-300 overflow-hidden"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-orange/5 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none" />
                <motion.div
                  className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-orange/10 border border-orange/40 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.15 + 0.1 }}
                >
                  <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8 text-orange" />
                </motion.div>

                <div className="flex-1 relative z-10">
                  <h3 className="text-2xl sm:text-3xl font-semibold mb-3 text-white tracking-tight">
                    {highlight.title}
                  </h3>
                  <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Highlights;

