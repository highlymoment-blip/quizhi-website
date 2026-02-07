import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Gradient background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 container-wide">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 bg-teal/10 rounded-full mb-6">
            <Sparkles size={16} className="text-teal" />
            <span className="text-sm font-semibold text-teal">Introducing Quizhi</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="gradient-text mb-6">
            Design AI Workflows Visually
          </motion.h1>

          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate/70 mb-8 leading-relaxed">
            Create powerful Agent Skills with a node-based workflow designer. No coding required. Export to graphics or integrate directly.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/highlymoment-blip/quizhi-project"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              Launch Now
              <ArrowRight size={20} />
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary"
            >
              View Demo
            </motion.button>
          </motion.div>

          {/* Feature badges */}
          <motion.div variants={itemVariants} className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Drag & Drop", value: "5 Node Types" },
              { label: "Export", value: "PNG & JSON" },
              { label: "Deploy", value: "One Click" },
              { label: "Open Source", value: "MIT License" },
            ].map((badge, i) => (
              <div key={i} className="p-4 bg-white rounded-lg border border-slate/10 shadow-sm hover:shadow-md transition-shadow">
                <p className="text-sm text-slate/60">{badge.label}</p>
                <p className="font-semibold text-navy">{badge.value}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-slate/30 rounded-full flex items-start justify-center p-2">
          <motion.div className="w-1 h-2 bg-teal rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
