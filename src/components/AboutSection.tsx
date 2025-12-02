import { motion } from "framer-motion";
import { Target, Eye, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Missão",
    description:
      "Construir comunidades sustentáveis que proporcionem qualidade de vida excepcional, contribuindo para o desenvolvimento urbano de Angola com habitações acessíveis e infraestrutura moderna.",
  },
  {
    icon: Eye,
    title: "Visão",
    description:
      "Ser a referência nacional em desenvolvimento habitacional, reconhecidos pela excelência arquitectónica, inovação sustentável e impacto positivo na vida das famílias angolanas.",
  },
  {
    icon: Heart,
    title: "Impacto Social",
    description:
      "Mais de 2.500 famílias beneficiadas, criação de milhares de empregos directos e indirectos, e desenvolvimento económico sustentável para a região.",
  },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">
              Sobre o Projecto
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">
              Transformando Sonhos em{" "}
              <span className="text-gradient-gold">Realidade</span>
            </h2>
            <div className="section-divider !mx-0 mb-8" />

            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              A Urbanização KK580 representa um marco no desenvolvimento habitacional angolano. 
              Com 2.546 unidades habitacionais, este empreendimento foi concebido para oferecer 
              muito mais do que casas — oferece um estilo de vida completo.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Planeada com os mais elevados padrões de qualidade e sustentabilidade, a KK580 
              integra espaços residenciais, comerciais e de lazer, criando uma comunidade 
              vibrante e autossuficiente onde as famílias podem prosperar.
            </p>

            <div className="flex items-center gap-8">
              <div>
                <span className="text-4xl font-display font-bold text-primary">2.546</span>
                <p className="text-muted-foreground text-sm">Habitações</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <span className="text-4xl font-display font-bold text-primary">100%</span>
                <p className="text-muted-foreground text-sm">Infraestruturado</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <span className="text-4xl font-display font-bold text-primary">5</span>
                <p className="text-muted-foreground text-sm">Tipologias</p>
              </div>
            </div>
          </motion.div>

          {/* Values Cards */}
          <div className="space-y-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6 hover-lift"
              >
                <div className="flex items-start gap-4">
                  <div className="icon-container shrink-0">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
