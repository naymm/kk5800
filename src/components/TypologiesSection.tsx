import { motion } from "framer-motion";
import { Building2, Home, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const typologies = [
  {
    type: "Apartamentos",
    icon: Building2,
    items: [
      { name: "T2", description: "2 Quartos • Ideal para casais", area: "75-85 m²" },
      { name: "T3", description: "3 Quartos • Perfeito para famílias", area: "95-110 m²" },
      { name: "T4", description: "4 Quartos • Espaço premium", area: "120-140 m²" },
    ],
  },
  {
    type: "Moradias",
    icon: Home,
    items: [
      { name: "V3", description: "3 Quartos • Jardim privativo", area: "150-180 m²" },
      { name: "V4", description: "4 Quartos • Luxo e conforto", area: "200-250 m²" },
    ],
  },
];

const TypologiesSection = () => {
  const scrollToContact = () => {
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="tipologias" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Tipologias Habitacionais
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">
            Encontre o Seu <span className="text-gradient-gold">Lar Ideal</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Diversas opções pensadas para cada estilo de vida, desde apartamentos modernos a moradias espaçosas.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {typologies.map((category, categoryIndex) => (
            <motion.div
              key={category.type}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-8 hover-lift"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="icon-container">
                  <category.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-bold">{category.type}</h3>
              </div>

              <div className="space-y-4">
                {category.items.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group flex items-center justify-between p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer"
                    onClick={scrollToContact}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-display font-bold text-primary">{item.name}</span>
                        <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary">
                          {item.area}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm mt-1">{item.description}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" onClick={scrollToContact}>
            Solicitar Planta Detalhada
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default TypologiesSection;
