import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Sparkles } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Users className="text-emerald-600" size={32} />,
      title: "Silaturahmi",
      description: "Tradisi berkunjung dan menjalin kembali tali persaudaraan yang sempat merenggang.",
      color: "bg-emerald-50"
    },
    {
      icon: <Heart className="text-gold-600" size={32} />,
      title: "Saling Memaafkan",
      description: "Momen fitrah untuk membersihkan diri dari segala salah dan khilaf antar sesama.",
      color: "bg-amber-50"
    },
    {
      icon: <Sparkles className="text-emerald-700" size={32} />,
      title: "Berbagi Berkah",
      description: "Wujud syukur melalui zakat, sedekah, dan berbagi kebahagiaan dengan mereka yang membutuhkan.",
      color: "bg-teal-50"
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-emerald-900 text-sm font-bold tracking-widest uppercase mb-4">Makna Lebaran</h2>
            <p className="text-3xl md:text-5xl font-extrabold text-emerald-950 mb-6">Kembali ke Fitrah</p>
            <div className="w-24 h-1.5 bg-gold-500 mx-auto rounded-full"></div>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-3xl mx-auto mt-8 text-lg text-emerald-800/70 font-medium leading-relaxed"
          >
            Idul Fitri bukan sekadar perayaan kemenangan setelah sebulan berpuasa, melainkan sebuah titik balik untuk menjadi pribadi yang lebih baik, tulus, dan penuh kasih sayang.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`p-10 rounded-3xl ${feature.color} border border-transparent hover:border-emerald-100 hover:shadow-2xl hover:shadow-emerald-900/5 transition-all group`}
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:shadow-md transition-shadow">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-emerald-900 mb-4">{feature.title}</h3>
              <p className="text-emerald-800/80 leading-relaxed font-medium">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
