'use client';

import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* 背景の光：Aboutとは逆に左側に配置 */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
          
          {/* タイトル部分 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tighter">
              Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Touch</span>
            </h2>
            <p className="text-slate-400 text-lg">
              新しいプロジェクトのご相談や、お仕事のご依頼をお待ちしております。
            </p>
          </motion.div>

          {/* フォーム部分 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-8 md:p-12 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-slate-400 ml-1">Name</label>
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400/50 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400 ml-1">Email</label>
                  <input 
                    type="email" 
                    placeholder="Email Address"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400/50 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-400 ml-1">Message</label>
                <textarea 
                  rows={5} 
                  placeholder="How can I help you?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400/50 transition-colors resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors"
              >
                <Send size={18} />
                メッセージを送る
              </motion.button>
            </form>

            <div className="mt-10 pt-10 border-t border-white/5 flex justify-center">
              <a 
                href="mailto:your.email@example.com" 
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <Mail size={18} />
                <span>your.email@example.com</span>
              </a>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}