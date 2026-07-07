import { motion } from "framer-motion";

const stats = [
  {
    id: "stat-1",
    value: "6+",
    label: "Years Experience",
    description: "Building scalable software, AI systems, and automation solutions."
  },
  {
    id: "stat-2",
    value: "150+",
    label: "Projects Delivered",
    description: "Delivering SaaS platforms, CRM/ERP systems, custom software solutions."
  },
  {
    id: "stat-3",
    value: "100%",
    label: "Client Satisfaction",
    description: "Consistently exceeding expectations with clean code and professional delivery."
  }
];

export default function Stats() {
  return (
    <section className="bg-bg py-20 md:py-32 relative overflow-hidden border-t border-stroke/20">
      {/* Background ambient spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/[0.02] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
              className="flex flex-col relative group"
            >
              {/* Giant numeral */}
              <div className="text-7xl md:text-8xl lg:text-9xl font-display font-light italic leading-none text-text-primary mb-4 tracking-tighter group-hover:scale-[1.02] origin-left transition-transform duration-500">
                {stat.value}
              </div>

              {/* Horizontal micro-divider with accent gradient color */}
              <div className="w-12 h-[2.5px] bg-stroke/60 rounded-full mb-4 group-hover:w-20 group-hover:accent-gradient transition-all duration-500" />

              {/* Label */}
              <h3 className="text-base font-semibold text-text-primary tracking-wide mb-2 uppercase font-body">
                {stat.label}
              </h3>

              {/* Description */}
              <p className="text-sm text-muted leading-relaxed max-w-xs">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
