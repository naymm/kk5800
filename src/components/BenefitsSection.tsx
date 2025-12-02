import { motion } from "framer-motion";
import { Car, ShieldCheck, Leaf, Hammer, LayoutGrid } from "lucide-react";

const benefits = [
  {
    icon: Car,
    title: "Mobilidade",
    description: "Vias planeadas, estacionamento amplo e acesso facilitado a transportes públicos.",
  },
  {
    icon: ShieldCheck,
    title: "Segurança",
    description: "Vigilância 24h, controlo de acessos e iluminação inteligente em toda a área.",
  },
  {
    icon: Leaf,
    title: "Áreas Verdes",
    description: "Parques, jardins e espaços naturais para momentos de lazer e bem-estar.",
  },
  {
    icon: Hammer,
    title: "Qualidade de Construção",
    description: "Materiais premium e acabamentos de excelência com garantia prolongada.",
  },
  {
    icon: LayoutGrid,
    title: "Planeamento Moderno",
    description: "Urbanismo inteligente com zonamento estratégico e infraestrutura sustentável.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Benefícios Exclusivos
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">
            Por Que Escolher a <span className="text-gradient-gold">KK5800</span>?
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Uma urbanização pensada em cada detalhe para proporcionar a melhor qualidade de vida.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`glass-card rounded-2xl p-8 hover-lift ${
                index === 4 ? "md:col-span-2 lg:col-span-1 lg:col-start-2" : ""
              }`}
            >
              <div className="icon-container mb-6">
                <benefit.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
