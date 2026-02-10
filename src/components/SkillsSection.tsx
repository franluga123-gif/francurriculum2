import { motion } from "framer-motion";
import { HeartHandshake, DollarSign, FolderOpen, CreditCard, CalendarDays, MessageCircle, Monitor } from "lucide-react";

const skills = [
  { icon: HeartHandshake, label: "Atendimento Humanizado" },
  { icon: DollarSign, label: "Rotinas Financeiras" },
  { icon: FolderOpen, label: "Organização Documental" },
  { icon: CreditCard, label: "Crédito e Cobrança" },
  { icon: CalendarDays, label: "Gestão de Agenda" },
  { icon: MessageCircle, label: "Comunicação e Ética" },
  { icon: Monitor, label: "Informática Básica" },
];

const SkillsSection = () => {
  return (
    <section id="habilidades" className="bg-card">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subtitle">Competências</p>
          <h2 className="section-title">Habilidades</h2>
          <div className="terracotta-divider" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="skill-card"
            >
              <skill.icon className="w-8 h-8 text-primary mx-auto mb-3" />
              <p className="text-sm font-medium text-foreground">{skill.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
