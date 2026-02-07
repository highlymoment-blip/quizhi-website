import { motion } from "framer-motion";
import { ArrowRight, Github, Code } from "lucide-react";

export default function CTA() {
  return (
    <section className="section-padding bg-gradient-to-r from-navy via-navy/95 to-navy/90 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container-wide relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-white mb-6">Ready to Design Your First Workflow?</h2>
          <p className="text-xl text-white/70 mb-8 leading-relaxed">
            Join developers and teams building powerful AI workflows with Quizhi. Start for free, no credit card required.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/highlymoment-blip/quizhi-project"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-teal text-white font-semibold rounded-lg hover:bg-teal/90 shadow-lg hover:shadow-xl transition-all duration-200 inline-flex items-center justify-center gap-2"
            >
              Launch on GitHub
              <ArrowRight size={20} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/highlymoment-blip/quizhi-project"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-navy transition-all duration-200 inline-flex items-center justify-center gap-2"
            >
              <Github size={20} />
              View on GitHub
            </motion.a>
          </motion.div>

          {/* Features list */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-3 gap-6 pt-8 border-t border-white/10"
          >
            {[
              { icon: Code, label: "Open Source", desc: "MIT License" },
              { icon: Github, label: "GitHub Ready", desc: "Codespaces support" },
              { icon: ArrowRight, label: "Easy Deploy", desc: "One-click setup" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="text-white/80">
                  <Icon size={24} className="mx-auto mb-2 text-teal" />
                  <p className="font-semibold text-white">{item.label}</p>
                  <p className="text-sm text-white/60">{item.desc}</p>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
