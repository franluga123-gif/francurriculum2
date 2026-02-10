import { motion } from "framer-motion";
import { Heart, TrendingUp, Users, ShieldCheck } from "lucide-react";

const highlights = [
  { icon: ShieldCheck, label: "Ética e Confiança" },
  { icon: Users, label: "Atendimento Humanizado" },
  { icon: TrendingUp, label: "Visão de Crescimento" },
  { icon: Heart, label: "Empatia e Comunicação" },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="bg-card">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subtitle">Sobre Mim</p>
          <h2 className="section-title">Quem sou eu</h2>
          <div className="terracotta-divider" />

          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Sou uma profissional dedicada com sólida experiência em rotinas financeiras, administrativas e atendimento ao cliente. Atuo com organização, responsabilidade e comprometimento em cada função que exerço.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Busco constantemente o crescimento profissional e acredito que a empatia e a comunicação clara são fundamentais para construir relações de confiança e contribuir para o sucesso das empresas onde atuo.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex flex-col items-center text-center p-4 rounded-lg bg-background border border-border"
                >
                  <item.icon className="w-6 h-6 text-primary mb-2" />
                  <span className="text-xs font-medium text-foreground">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
