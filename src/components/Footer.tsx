import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-secondary/50 border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="font-display text-2xl font-bold">
              <span className="text-primary">KK</span>580
            </span>
            <p className="text-muted-foreground text-sm mt-1">
              O futuro começa aqui.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center md:text-right"
          >
            <p className="text-muted-foreground text-sm">
              © {currentYear} Urbanização KK580. Todos os direitos reservados.
            </p>
            <p className="text-muted-foreground text-xs mt-1">
              Luanda, Angola
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
