import { motion } from "framer-motion";
import { GraduationCap, Award, Car } from "lucide-react";

const courses = [
  "Técnico em Recursos Humanos",
  "Técnico em Logística",
  "Atendimento ao Cliente",
  "Gestão de Crédito e Cobrança",
  "Informática Básica",
];

const EducationSection = () => {
  return (
    <section id="formacao" className="bg-background">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subtitle">Formação</p>
          <h2 className="section-title">Educação e Cursos</h2>
          <div className="terracotta-divider" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mt-8">
          {/* Formação */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card border border-border rounded-lg p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h3 className="text-lg font-semibold text-foreground font-display">Formação Acadêmica</h3>
            </div>
            <p className="text-muted-foreground text-sm">Ensino Médio Completo</p>
          </motion.div>

          {/* Cursos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-card border border-border rounded-lg p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-6 h-6 text-primary" />
              <h3 className="text-lg font-semibold text-foreground font-display">Cursos e Qualificações</h3>
            </div>
            <ul className="space-y-2">
              {courses.map((course) => (
                <li key={course} className="text-sm text-muted-foreground flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  {course}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Habilitação */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground bg-card border border-border rounded-lg px-4 py-2"
        >
          <Car className="w-4 h-4 text-primary" />
          Habilitação A/B
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
