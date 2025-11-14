import { motion } from 'framer-motion';
import { Shield, Zap, Target, Radar } from 'lucide-react';
import img1 from '../assets/images/img1.jpg';
import img2 from '../assets/images/img2.jpg';
import img3 from '../assets/images/img3.jpg';
import img4 from '../assets/images/img4.jpg';

const products = [
  {
    icon: Shield,
    title: 'Tactical Reconnaissance',
    description: 'Advanced surveillance systems with extended range and real-time intelligence capabilities.',
    color: 'from-orange to-orange/60',
    image: img1
  },
  {
    icon: Zap,
    title: 'Autonomous Swarm',
    description: 'Coordinated multi-drone operations with AI-powered mission planning and execution.',
    color: 'from-orange/80 to-orange/40',
    image: img2
  },
  {
    icon: Target,
    title: 'Precision Strike',
    description: 'High-accuracy payload delivery systems with advanced targeting and guidance technology.',
    color: 'from-orange to-orange/60',
    image: img3
  },
  {
    icon: Radar,
    title: 'Electronic Warfare',
    description: 'Specialized platforms for signal intelligence, jamming, and electronic countermeasures.',
    color: 'from-orange/80 to-orange/40',
    image: img4
  }
];

const Products = () => {
  return (
    <section id="products" className="py-12 sm:py-20 md:py-32 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="bg-black/60 border border-gray-800/70 rounded-[32px] p-6 sm:p-10 md:p-14 shadow-[0_35px_120px_rgba(0,0,0,0.45)]"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-xs sm:text-sm text-gray-400 mb-4 uppercase tracking-[0.4em]">
              Find the best solutions for you
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
              <span className="text-white">Products</span>
              <span className="text-orange">.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {products.map((product, index) => {
              const Icon = product.icon;
              return (
                <motion.div
                  key={index}
                  className="group relative bg-black/70 border border-white/5 rounded-[28px] overflow-hidden hover:border-orange/70 transition-all duration-300 shadow-[0_25px_80px_rgba(0,0,0,0.35)]"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  {/* Product Image */}
                  <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-30 transition-opacity duration-300`}></div>

                    {/* Icon overlay */}
                    <div className="absolute top-4 right-4">
                      <motion.div
                        className="bg-black/70 backdrop-blur-md p-2 rounded-[14px] border border-white/10"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-orange" />
                      </motion.div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6 md:p-8">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 text-white tracking-tight group-hover:text-orange transition-colors">
                      {product.title}
                    </h3>

                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.div>
              );
            })}
          </div>

          {/* Navigation arrows for carousel (optional) */}
          <div className="flex justify-center gap-4 mt-10 sm:mt-14">
            <motion.button
              className="p-3 border border-white/10 text-gray-400 hover:text-orange hover:border-orange transition-colors rounded-[14px] bg-black/60"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Previous products"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            <motion.button
              className="p-3 border border-white/10 text-gray-400 hover:text-orange hover:border-orange transition-colors rounded-[14px] bg-black/60"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Next products"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
