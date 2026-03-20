import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Copy, Check } from 'lucide-react';

const Greeting = () => {
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');
  const [copied, setCopied] = useState(false);

  const generateGreeting = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const messages = [
      `Selamat Hari Raya Idul Fitri 1447 H, ${name}! Mohon maaf lahir dan batin. Semoga Allah SWT menerima amal ibadah kita semua.`,
      `Taqabbalallahu minna wa minkum, shiyamana wa shiyamakum. Selamat Lebaran, ${name}! Semoga hari-harimu penuh dengan kebahagiaan dan keberkahan.`,
      `${name} sekeluarga mengucapkan: Selamat Idul Fitri 1447 H. Mohon maaf atas segala khilaf dan lisan yang kurang berkenan.`,
      `Di hari yang suci ini, mari kita buka lembaran baru dengan saling memaafkan. Selamat Lebaran, ${name}!`,
    ];

    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    setGreeting(randomMsg);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(greeting);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="greeting" className="py-24 bg-emerald-50/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-emerald-100 flex flex-col md:flex-row">
          {/* Left Side: Illustration or Visual */}
          <div className="md:w-1/3 bg-emerald-900 p-12 text-center text-white flex flex-center justify-center items-center relative overflow-hidden">
             <div className="z-10 relative">
               <motion.div 
                 animate={{ rotate: 15 }}
                 className="w-24 h-24 bg-gold-400 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg transform rotate-12"
               >
                 <Send className="text-emerald-900" size={40} />
               </motion.div>
               <h3 className="text-2xl font-bold mb-4">Buat Ucapan</h3>
               <p className="text-emerald-100 text-sm font-light">Tuliskan namamu dan dapatkan ucapan Lebaran eksklusif.</p>
             </div>
             
             {/* Background Decoration */}
             <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-48 h-48 bg-emerald-800 rounded-full blur-3xl"></div>
             <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-48 h-48 bg-gold-500/20 rounded-full blur-3xl"></div>
          </div>

          {/* Right Side: Form & Output */}
          <div className="md:w-2/3 p-10 md:p-14">
            <form onSubmit={generateGreeting} className="space-y-6">
              <div>
                <label className="block text-emerald-900 font-bold mb-3 text-lg">Nama Lengkap</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masukkan namamu..."
                  className="w-full px-6 py-4 rounded-2xl bg-emerald-50 border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-emerald-950 transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg transition-all transform active:scale-95"
              >
                Buat Ucapan
              </button>
            </form>

            <AnimatePresence>
              {greeting && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="mt-10 p-8 rounded-3xl bg-gold-50 border-2 border-gold-200 border-dashed relative group"
                >
                  <p className="text-emerald-900 text-lg md:text-xl font-medium leading-relaxed italic pr-12">
                     "{greeting}"
                  </p>
                  <button
                    onClick={copyToClipboard}
                    className="absolute top-6 right-6 p-3 rounded-xl bg-white text-emerald-600 hover:text-emerald-800 shadow-sm border border-emerald-100 transition-all hover:shadow-md"
                  >
                    {copied ? <Check size={20} className="text-emerald-600" /> : <Copy size={20} />}
                  </button>
                  {copied && (
                    <span className="absolute -bottom-8 right-6 text-emerald-600 text-sm font-bold flex items-center gap-1">
                      Berhasil Disalin!
                    </span>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Greeting;
