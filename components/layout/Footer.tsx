'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-950 pt-20 pb-10 overflow-hidden border-t border-white/5">
      {/* 背景の光：Heroと対になるように配置 */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-blue-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* 左側：ブランドメッセージ */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white tracking-tighter">
              PORTFOLIO
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              最新のテクノロジーとデザインを組み合わせて、
              想像を超えるデジタル体験を形にします。
            </p>
          </div>

          {/* 中央：ナビゲーション */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Links</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#about" className="hover:text-cyan-400 transition-colors">About</a></li>
              <li><a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a></li>
              <li><a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* 右側：SNS・連絡先 */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Connect</h4>
            <div className="flex gap-4">
              {[
                { icon: Github, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Mail, href: 'mailto:your@example.com' }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="p-2 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/20 transition-all"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
            <p className="text-slate-500 text-xs">your.email@example.com</p>
          </div>
        </div>

        {/* 下段：コピーライト */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs">
            © {currentYear} Portfolio. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-slate-500 text-xs">
            <span>Made with</span>
            <Heart size={12} className="text-red-500 fill-current" />
            <span>using Next.js & Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
}