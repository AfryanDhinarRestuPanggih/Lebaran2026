import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
  const images = [
    { url: '/images/mosque.png', title: 'Suasana Masjid' },
    { url: '/images/ketupat.png', title: 'Ketupat Lebaran' },
    { url: '/images/family.png', title: 'Keluarga Bahagia' },
    { url: '/images/lanterns.png', title: 'Lampu Hias' },
    { url: '/images/ziarah.png', title: 'Ziarah Kubur' },
    { url: '/images/fashion.png', title: 'Baju Lebaran' },
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-emerald-900 text-sm font-bold tracking-widest uppercase mb-4">Momen Indah</h2>
            <p className="text-3xl md:text-5xl font-extrabold text-emerald-950 mb-6">Galeri Lebaran</p>
            <div className="w-24 h-1.5 bg-emerald-600 mx-auto rounded-full"></div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-square md:aspect-[4/3] rounded-[2.5rem] overflow-hidden group shadow-lg"
            >
              <img 
                src={image.url} 
                alt={image.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <div>
                   <span className="inline-block px-3 py-1 bg-gold-500 text-emerald-950 text-xs font-bold rounded-full mb-2">
                     {image.title}
                   </span>
                   <p className="text-white text-lg font-bold">Kenangan Fitrah 1447 H</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
