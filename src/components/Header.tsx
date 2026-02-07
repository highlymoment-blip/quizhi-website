import { motion } from "framer-motion";
import { Github } from "lucide-react";

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-cream/80 backdrop-blur-md border-b border-slate/10"
    >
      <div className="container-wide flex items-center justify-between py-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-teal to-gold rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">Q</span>
          </div>
          <span className="font-bold text-xl text-navy">Quizhi</span>
        </motion.div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-slate hover:text-teal transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="text-slate hover:text-teal transition-colors">
            How It Works
          </a>
          <a href="#use-cases" className="text-slate hover:text-teal transition-colors">
            Use Cases
          </a>
        </nav>

        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="https://github.com/highlymoment-blip/quizhi-project"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-navy text-white rounded-lg hover:bg-navy/90 transition-colors"
        >
          <Github size={18} />
          <span className="hidden sm:inline">GitHub</span>
        </motion.a>
      </div>
    </motion.header>
  );
}
