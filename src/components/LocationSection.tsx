import { motion } from "framer-motion";
import { MapPin, Clock, Car, Plane } from "lucide-react";

const proximities = [
  { icon: Car, label: "Centro da Cidade", time: "15 min" },
  { icon: Plane, label: "Aeroporto", time: "25 min" },
  { icon: MapPin, label: "Vias Principais", time: "5 min" },
  { icon: Clock, label: "Zona Industrial", time: "10 min" },
];

const LocationSection = () => {
  return (
    <section id="localizacao" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Localização Privilegiada
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">
            Conectado ao Que <span className="text-gradient-gold">Importa</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Estrategicamente posicionada para oferecer fácil acesso às principais vias e pontos de interesse.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-2 shadow-elevated"
          >
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-navy-light">
              {/* Stylized Map */}
              <div className="absolute inset-0 bg-gradient-to-br from-navy-light to-secondary">
                <svg
                  viewBox="0 0 400 300"
                  className="w-full h-full opacity-30"
                  fill="none"
                >
                  {/* Grid Lines */}
                  {[...Array(10)].map((_, i) => (
                    <line
                      key={`h-${i}`}
                      x1="0"
                      y1={i * 30}
                      x2="400"
                      y2={i * 30}
                      stroke="currentColor"
                      strokeWidth="0.5"
                      className="text-primary/20"
                    />
                  ))}
                  {[...Array(14)].map((_, i) => (
                    <line
                      key={`v-${i}`}
                      x1={i * 30}
                      y1="0"
                      x2={i * 30}
                      y2="300"
                      stroke="currentColor"
                      strokeWidth="0.5"
                      className="text-primary/20"
                    />
                  ))}
                  {/* Roads */}
                  <path
                    d="M0 150 L400 150"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="text-primary/40"
                  />
                  <path
                    d="M200 0 L200 300"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="text-primary/40"
                  />
                  <path
                    d="M50 50 L350 250"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-primary/30"
                  />
                </svg>
              </div>

              {/* Location Pin */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                viewport={{ once: true }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="relative">
                  <div className="absolute -inset-8 bg-primary/20 rounded-full animate-ping" />
                  <div className="absolute -inset-4 bg-primary/30 rounded-full" />
                  <div className="relative w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-gold">
                    <MapPin className="w-6 h-6 text-primary-foreground" />
                  </div>
                </div>
              </motion.div>

              {/* Label */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="glass-card rounded-lg px-4 py-3 flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-semibold text-sm">Urbanização KK5800</p>
                    <p className="text-muted-foreground text-xs">Luanda, Angola</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Proximities */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="font-display text-2xl font-bold mb-8"
            >
              Tempos de Deslocação
            </motion.h3>

            <div className="grid grid-cols-2 gap-4">
              {proximities.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card rounded-xl p-5 hover-lift"
                >
                  <item.icon className="w-8 h-8 text-primary mb-3" />
                  <p className="text-muted-foreground text-sm mb-1">{item.label}</p>
                  <p className="font-display text-2xl font-bold text-primary">{item.time}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
              className="mt-8 p-6 rounded-xl border border-primary/30 bg-primary/5"
            >
              <h4 className="font-semibold text-primary mb-2">Pontos Estratégicos</h4>
              <ul className="text-muted-foreground text-sm space-y-2">
                <li>• Acesso directo à Estrada Nacional Principal</li>
                <li>• Proximidade a centros comerciais estabelecidos</li>
                <li>• Zona em forte desenvolvimento económico</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
