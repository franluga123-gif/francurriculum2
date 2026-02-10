import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

interface Experience {
  company: string;
  period: string;
  roles: string[];
  tasks: string[];
}

const experiences: Experience[] = [
  {
    company: "Clínica Odontológica",
    period: "Atual",
    roles: ["Agente / Recepcionista"],
    tasks: [
      "Atendimento presencial, telefônico e digital",
      "Marcação e organização de agendas",
      "Cadastro e atualização de pacientes",
      "Organização de prontuários",
      "Controle de convênios e autorizações",
      "Contas a pagar e receber",
      "Fechamento de caixa e relatórios financeiros",
      "Compras e controle de materiais",
      "Contato com fornecedores",
      "Suporte à equipe clínica",
      "Atendimento humanizado e ética profissional",
    ],
  },
  {
    company: "Pereira e Martins",
    period: "2016 – 2024",
    roles: ["Operadora de Caixa", "Assistente de Cartões", "Fiscal de Caixa", "Assistente Administrativa"],
    tasks: [
      "Análise de crédito e cobranças",
      "Conciliações financeiras",
      "Organização documental",
      "Rotinas financeiras e administrativas",
    ],
  },
  {
    company: "Hiper Senna",
    period: "2024 – 2025",
    roles: ["Assistente Financeiro"],
    tasks: [
      "Rotinas financeiras e administrativas",
    ],
  },
  {
    company: "Escrimat",
    period: "2024",
    roles: ["Assistente Administrativa"],
    tasks: [
      "Análise de crédito",
      "Emissão de notas fiscais",
      "Conciliação bancária",
      "Controle de fluxo de caixa",
      "Organização documental",
      "Atendimento a clientes e fornecedores",
    ],
  },
  {
    company: "CVS Construtora",
    period: "2015",
    roles: ["Auxiliar Administrativa"],
    tasks: ["Rotinas administrativas"],
  },
  {
    company: "Cine Foto Vaz",
    period: "2011 – 2014",
    roles: ["Auxiliar"],
    tasks: ["Organização e manutenção de ambiente e equipamentos"],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experiencia" className="bg-background">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subtitle">Trajetória</p>
          <h2 className="section-title">Experiência Profissional</h2>
          <div className="terracotta-divider" />
        </motion.div>

        <div className="mt-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="timeline-item"
            >
              <div className="timeline-dot" />
              <div className="mb-1 flex flex-wrap items-baseline gap-2">
                <h3 className="text-lg font-semibold text-foreground font-display">{exp.company}</h3>
                <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full">
                  {exp.period}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {exp.roles.map((role) => (
                  <span key={role} className="text-xs text-muted-foreground border border-border px-2 py-0.5 rounded">
                    {role}
                  </span>
                ))}
              </div>
              <ul className="space-y-1">
                {exp.tasks.map((task) => (
                  <li key={task} className="text-sm text-muted-foreground flex items-start gap-2">
                    <Briefcase className="w-3 h-3 text-primary mt-1 flex-shrink-0" />
                    {task}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
