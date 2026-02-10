import { motion } from "framer-motion";
import { Download, Mail, Phone, MapPin } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpeg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-background overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="section-container w-full">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="order-2 md:order-1"
          >
            <p className="section-subtitle">Portfólio Profissional</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-4 font-display">
              Francisca<br />
              <span className="text-gradient-terracotta">Ferreira da Silva</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground mb-3 font-medium">
              Assistente Administrativa | Atendimento Humanizado | Financeiro | Crédito e Cobrança
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-md">
              Profissional organizada, ética e comprometida, com ampla experiência em rotinas administrativas, financeiras e atendimento ao público com excelência.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <a
                href="#contato"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium text-sm transition-all duration-300 hover:opacity-90 hover:shadow-lg"
              >
                <Mail className="w-4 h-4" />
                Contato
              </a>
              <a
                href="#contato"
                className="inline-flex items-center gap-2 border border-primary text-primary px-6 py-3 rounded-lg font-medium text-sm transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
              >
                <Download className="w-4 h-4" />
                Baixar Currículo
              </a>
            </div>

            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                Parauapebas – PA
              </span>
              <span className="inline-flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-primary" />
                (94) 98117-0642
              </span>
            </div>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="order-1 md:order-2 flex justify-center"
          >
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl">
                <img
                  src={profilePhoto}
                  alt="Francisca Ferreira da Silva - Assistente Administrativa"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Decorative ring */}
              <div className="absolute -inset-3 rounded-full border-2 border-primary/10 -z-10" />
              <div className="absolute -inset-6 rounded-full border border-primary/5 -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
