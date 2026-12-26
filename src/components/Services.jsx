import { motion } from "framer-motion";
import { MessageSquare, Workflow, Handshake, Code } from "lucide-react";
import { SERVICES, SERVICES_HEADING } from "../constants";

const icons = {
  chat: MessageSquare,
  workflow: Workflow,
  agency: Handshake,
  code: Code,
};

const Services = () => {
  return (
    <section className="relative py-24 lg:py-32 border-t border-neutral-100 dark:border-neutral-900" id="services">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-sm font-semibold text-violet-600 dark:text-violet-400 uppercase tracking-widest mb-3">
            {SERVICES_HEADING.eyebrow}
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white">
            {SERVICES_HEADING.title}
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
          {SERVICES.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-6 lg:p-8 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
              >
                <Icon className="w-6 h-6 text-violet-600 dark:text-violet-400 mb-5" />
                <h3 className="text-lg lg:text-xl font-bold text-neutral-900 dark:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm lg:text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
