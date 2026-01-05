'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react'; // アイコンを追加
import { Badge } from '@/components/ui/badge'; // Badgeコンポーネントを使用

const projectsData = [
  {
    title: 'Personal Portfolio Website',
    description: 'Next.jsとTailwind CSSで構築した、パフォーマンスと視覚効果にこだわったポートフォリオサイトです。',
    image: 'https://via.placeholder.com/600x400/1e293b/e2e8f0?text=Portfolio+Site', // 適当な画像URL
    tags: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    github: '#', // 実際のGitHubリンクに置き換えてください
    live: '#', // 実際のデプロイリンクに置き換えてください
  },
  {
    title: 'E-commerce Platform',
    description: 'ReactとNode.jsを使用したフルスタックECサイト。決済機能や管理画面も実装。',
    image: 'https://via.placeholder.com/600x400/1e293b/e2e8f0?text=E-commerce+Platform',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: '#',
    live: '#',
  },
  {
    title: 'Task Management App',
    description: 'ユーザーがタスクを管理できるシンプルなWebアプリケーション。効率的なUI/UXを追求。',
    image: 'https://via.placeholder.com/600x400/1e293b/e2e8f0?text=Task+App',
    tags: ['Vue.js', 'Firebase', 'TypeScript'],
    github: '#',
    live: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16 text-center">
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Projects</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <img src={project.image} alt={project.title} className="w-full h-56 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-white">{project.title}</h3>
                <p className="text-slate-400 text-base mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline" className="px-3 py-1 text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-4">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                  >
                    <Github size={20} /> GitHub
                  </motion.a>
                  {project.live && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -3 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                    >
                      <ExternalLink size={20} /> Live Site
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}