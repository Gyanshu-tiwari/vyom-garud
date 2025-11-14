import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your message. We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 sm:py-32 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-6xl mx-auto bg-black/60 border border-gray-800/70 rounded-[36px] p-6 sm:p-10 md:p-14 shadow-[0_30px_100px_rgba(0,0,0,0.45)]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-white">Contact</span>
            <span className="text-orange">.</span>
          </motion.h2>

          <motion.p
            className="text-gray-400 text-center mb-12 text-lg sm:text-xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Get in touch with our team
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            {/* Contact Form */}
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-6 bg-black/30 border border-white/5 rounded-[28px] p-6 sm:p-8 backdrop-blur-md"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black/60 border border-gray-800/80 rounded-[14px] text-white focus:outline-none focus:border-orange transition-colors"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black/60 border border-gray-800/80 rounded-[14px] text-white focus:outline-none focus:border-orange transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 bg-black/60 border border-gray-800/80 rounded-[20px] text-white focus:outline-none focus:border-orange transition-colors resize-none"
                  placeholder="Your Message"
                />
              </div>

              <motion.button
                type="submit"
                className="w-full sm:w-[250px] px-8 py-4 bg-orange text-white font-semibold rounded-[18px] flex items-center justify-center gap-2 hover:bg-orange/90 transition-colors shadow-[0_20px_40px_rgba(255,123,0,0.35)]"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
                <Send className="w-5 h-5" />
              </motion.button>
            </motion.form>

            {/* Contact Information */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-black/30 border border-white/5 rounded-[28px] p-6 sm:p-8 backdrop-blur-md">
                <h3 className="text-2xl font-bold mb-6 text-white">Get in Touch</h3>
                
                <div className="space-y-6">
                  <motion.div
                    className="flex items-start gap-4"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Mail className="w-6 h-6 text-orange flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-gray-400 text-sm mb-1">Email</div>
                      <a href="mailto:contact@vyomgarud.com" className="text-white hover:text-orange transition-colors">
                        contact@vyomgarud.com
                      </a>
                    </div>
                  </motion.div>

                  <motion.div
                    className="flex items-start gap-4"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Phone className="w-6 h-6 text-orange flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-gray-400 text-sm mb-1">Phone</div>
                      <a href="tel:+1234567890" className="text-white hover:text-orange transition-colors">
                        +1 (234) 567-890
                      </a>
                    </div>
                  </motion.div>

                  <motion.div
                    className="flex items-start gap-4"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <MapPin className="w-6 h-6 text-orange flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-gray-400 text-sm mb-1">Address</div>
                      <div className="text-white">
                        123 Defense Avenue<br />
                        Technology Park, ST 12345
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Footer */}
          <motion.div
            className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p>&copy; {new Date().getFullYear()} VyomGarud. All rights reserved.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

