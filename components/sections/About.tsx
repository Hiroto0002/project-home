'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* 背景の光：Heroと位置をずらして配置し、奥行きを出す */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* タイトル部分 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tighter">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Me</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full" />
          </motion.div>

          {/* コンテンツ部分 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-slate-400 text-lg leading-relaxed mb-6">
                最新のWeb技術に触れることが大好きで、デザインとコードの境界線をなくすような開発を目指しています。
              </p>
              <p className="text-slate-400 text-lg leading-relaxed">
                ただ作るだけでなく、ユーザーが「心地よい」と感じるアニメーションや、直感的な操作性を大切にしています。
              </p>
            </motion.div>

            {/* 実績ハイライト：Heroのボタンに近いスタイル */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-3xl font-bold text-white mb-1">3+</div>
                <div className="text-sm text-slate-500 uppercase tracking-wider">Years Exp.</div>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-3xl font-bold text-white mb-1">20+</div>
                <div className="text-sm text-slate-500 uppercase tracking-wider">Projects</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}