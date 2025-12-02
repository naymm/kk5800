import { motion } from "framer-motion";
import { Baby, GraduationCap, Stethoscope, Shield, Trees } from "lucide-react";

const services = [
  {
    icon: Baby,
    title: "Creche",
    description: "Educação infantil de qualidade próxima de casa",
  },
  {
    icon: GraduationCap,
    title: "Escolas",
    description: "Ensino primário e secundário na urbanização",
  },
  {
    icon: Stethoscope,
    title: "Hospitais & Clínicas",
    description: "Atendimento médico completo 24 horas",
  },
  {
    icon: Shield,
    title: "Esquadra Policial",
    description: "Segurança pública permanente",
  },
  {
    icon: Trees,
    title: "Parques de Diversões",
    description: "Áreas de lazer para toda a família",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Serviços Públicos
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">
            Infraestrutura <span className="text-gradient-gold">Completa</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Todos os serviços essenciais para uma vida plena e tranquila, integrados na urbanização.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group text-center p-6"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="icon-container mx-auto mb-4"
              >
                <service.icon className="w-7 h-7 text-primary" />
              </motion.div>
              <h3 className="font-semibold text-sm mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
