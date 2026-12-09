"use client";
import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    "title": "Retail Billing",
    "desc": "Explore retail billing and inventory.",
    "icon": "📦",
    "color": "from-blue-500/20 to-cyan-500/20"
  },
  {
    "title": "Restaurant Workflows",
    "desc": "Use the workflows relevant to your business. For restaurants, review how orders, kitchen tickets and billing fit together in the selected setup.",
    "icon": "🍳",
    "color": "from-orange-500/20 to-red-500/20"
  },
  {
    "title": "Other Industries",
    "desc": "Explore DigiNizam solutions for retail, restaurants, pharmacies, snooker clubs and other supported business workflows.",
    "icon": "🌐",
    "color": "from-emerald-500/20 to-teal-500/20"
  }
];

const FeaturesPowerful = () => {
  return (
    <section className="py-8 md:py-10 bg-surface/10 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-4 md:mb-5"
        >
          <span className="section-label">All-in-One POS</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            One Platform for Retail, Restaurants and More
          </h2>
          <div className="section-divider mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-4">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card p-6 md:p-4 rounded-[28px] md:rounded-[40px] border border-surface-border/50 group relative overflow-hidden"
            >
              <motion.div 
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center text-lg mb-4 group-hover:scale-110 transition-transform`}
              >
                {f.icon}
              </motion.div>
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-interaction transition-colors">{f.title}</h3>
              <p className="text-muted leading-relaxed font-medium">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesPowerful;
