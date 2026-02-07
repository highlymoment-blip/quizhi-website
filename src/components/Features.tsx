import { motion } from "framer-motion";
import { Zap, Palette, Download, Layers, Sparkles, Code } from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Node-Based Designer",
    description: "Intuitive drag-and-drop interface with 5 powerful node types for building complex workflows.",
    color: "from-teal to-cyan",
  },
  {
    icon: Palette,
    title: "Visual Canvas",
    description: "Interactive grid-based canvas with real-time node editing and visual feedback.",
    color: "from-gold to-amber",
  },
  {
    icon: Download,
    title: "Export Anywhere",
    description: "Export your workflows as PNG graphics or JSON for integration with other systems.",
    color: "from-purple to-pink",
  },
  {
    icon: Code,
    title: "No Code Required",
    description: "Design powerful AI workflows without writing a single line of code.",
    color: "from-blue to-cyan",
  },
  {
    icon: Sparkles,
    title: "Playful Design",
    description: "Beautiful, intuitive interface that makes workflow design enjoyable and engaging.",
    color: "from-rose to-red",
  },
  {
    icon: Zap,
    title: "One-Click Deploy",
    description: "Deploy instantly to GitHub Codespaces or your preferred hosting platform.",
    color: "from-yellow to-orange",
  },
];

export default function Features() {
  return (
    <section id="features" className="section-padding bg-white/50 backdrop-blur-sm">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Powerful Features</h2>
          <p className="text-xl text-slate/60 max-w-2xl mx-auto">
            Everything you need to create, visualize, and deploy AI workflows
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="card-hover p-8 bg-white rounded-2xl border border-slate/10 shadow-sm"
              >
                <motion.div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Icon size={28} className="text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-navy mb-3">{feature.title}</h3>
                <p className="text-slate/60 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
