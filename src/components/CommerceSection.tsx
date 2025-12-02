import { motion } from "framer-motion";
import { Briefcase, Store, ShoppingBag } from "lucide-react";

const commerceItems = [
  {
    icon: Briefcase,
    title: "Escritórios",
    description: "Espaços corporativos modernos para impulsionar o seu negócio",
  },
  {
    icon: Store,
    title: "Lojas",
    description: "Pontos comerciais estratégicos com grande visibilidade",
  },
  {
    icon: ShoppingBag,
    title: "Centro Comercial",
    description: "Shopping integrado com marcas nacionais e internacionais",
  },
];

const CommerceSection = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Comércio e Serviços
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">
            Tudo ao Seu <span className="text-gradient-gold">Alcance</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Uma urbanização completa com infraestrutura comercial integrada para maior conveniência.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {commerceItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-8 text-center hover-lift group"
            >
              <div className="icon-container mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommerceSection;
