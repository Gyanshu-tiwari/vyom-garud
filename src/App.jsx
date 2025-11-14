import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Highlights from './components/Highlights';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-charcoal">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Highlights />
      <Contact />
    </div>
  );
}

export default App;
