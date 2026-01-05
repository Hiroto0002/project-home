export default function Navigation() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-slate-950/60 backdrop-blur-md text-white">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="text-xl font-bold tracking-tighter hover:opacity-80 transition-opacity cursor-pointer">
          PORTFOLIO
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
          <a href="#" className="hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-white transition-colors">Projects</a>
          <a href="#" className="bg-white text-black px-4 py-2 rounded-full hover:bg-slate-200 transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
}