import { motion } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create Nodes",
    description: "Drag nodes from the palette onto your canvas. Choose from Input, Process, Decision, Data, and Output types.",
  },
  {
    number: "02",
    title: "Configure Properties",
    description: "Select nodes and edit their properties in the inspector panel. Add titles, descriptions, and settings.",
  },
  {
    number: "03",
    title: "Connect & Design",
    description: "Build your complete workflow by connecting nodes together to create powerful AI skill chains.",
  },
  {
    number: "04",
    title: "Export & Deploy",
    description: "Export as PNG for sharing or JSON for integration. Deploy to Codespaces with one click.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">How It Works</h2>
          <p className="text-xl text-slate/60 max-w-2xl mx-auto">
            Get started in minutes with our intuitive workflow designer
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-20 left-full w-6 h-0.5 bg-gradient-to-r from-teal to-transparent" />
              )}

              <div className="bg-white rounded-2xl p-8 border border-slate/10 shadow-sm hover:shadow-lg transition-shadow h-full">
                <motion.div
                  className="w-16 h-16 rounded-xl bg-gradient-to-br from-teal to-cyan flex items-center justify-center mb-6"
                  whileHover={{ rotate: -10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <span className="text-2xl font-bold text-white">{step.number}</span>
                </motion.div>
                <h3 className="text-xl font-bold text-navy mb-3">{step.title}</h3>
                <p className="text-slate/60 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-slate/60 mb-6">Ready to start designing?</p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/highlymoment-blip/quizhi-project"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            Launch Quizhi
            <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
