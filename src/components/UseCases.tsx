import { motion } from "framer-motion";
import { Brain, Zap, TrendingUp, Users } from "lucide-react";

const useCases = [
  {
    icon: Brain,
    title: "AI Workflow Design",
    description: "Create complex multi-step AI workflows with visual clarity and intuitive controls.",
    examples: ["Chatbot pipelines", "Data processing chains", "Content generation flows"],
  },
  {
    icon: TrendingUp,
    title: "Business Automation",
    description: "Automate business processes with visual workflow design and easy integration.",
    examples: ["Lead scoring", "Document processing", "Report generation"],
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Share and collaborate on workflows with your team using visual representations.",
    examples: ["Workflow documentation", "Process sharing", "Team training"],
  },
  {
    icon: Zap,
    title: "Rapid Prototyping",
    description: "Quickly prototype and test AI workflows without writing any code.",
    examples: ["MVP development", "Proof of concepts", "Experimentation"],
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="section-padding bg-gradient-to-b from-navy/5 to-teal/5">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Perfect For</h2>
          <p className="text-xl text-slate/60 max-w-2xl mx-auto">
            Quizhi works for teams and individuals across industries
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 border border-slate/10 shadow-sm hover:shadow-lg transition-all"
              >
                <motion.div
                  className="w-12 h-12 rounded-lg bg-gradient-to-br from-teal to-cyan flex items-center justify-center mb-4"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Icon size={24} className="text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-navy mb-3">{useCase.title}</h3>
                <p className="text-slate/60 mb-6 leading-relaxed">{useCase.description}</p>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-slate/70">Common uses:</p>
                  <ul className="space-y-1">
                    {useCase.examples.map((example, i) => (
                      <li key={i} className="text-sm text-slate/60 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal" />
                        {example}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
