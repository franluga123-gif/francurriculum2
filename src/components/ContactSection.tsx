import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contato" className="bg-card">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subtitle">Fale Comigo</p>
          <h2 className="section-title">Contato</h2>
          <div className="terracotta-divider" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          <a
            href="tel:+5594981170642"
            className="flex items-center gap-4 bg-background border border-border rounded-lg p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-md"
          >
            <Phone className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Telefone</p>
              <p className="text-sm font-medium text-foreground">(94) 98117-0642</p>
            </div>
          </a>

          <a
            href="mailto:franluga123@gmail.com"
            className="flex items-center gap-4 bg-background border border-border rounded-lg p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-md"
          >
            <Mail className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">E-mail</p>
              <p className="text-sm font-medium text-foreground">franluga123@gmail.com</p>
            </div>
          </a>

          <a
            href="https://wa.me/5594981170642"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-primary text-primary-foreground rounded-lg p-5 transition-all duration-300 hover:opacity-90 hover:shadow-md sm:col-span-2 lg:col-span-1"
          >
            <MessageCircle className="w-5 h-5" />
            <div>
              <p className="text-xs opacity-80">WhatsApp</p>
              <p className="text-sm font-medium">Enviar mensagem</p>
            </div>
          </a>
        </div>

        <div className="flex items-center gap-2 mt-6 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 text-primary" />
          Rua T 1, Qd 318, Lote 4 – Cidade Jardim – Parauapebas – PA
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
