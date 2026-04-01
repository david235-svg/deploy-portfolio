import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-[90vw] max-w-4xl mx-auto px-6"
    >
      <div className="bg-black/50 backdrop-blur-xl border border-white/20 rounded-2xl p-4 flex items-center justify-between">
        <motion.div 
          className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
          whileHover={{ scale: 1.05 }}
        >
          YourName
        </motion.div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-white/80 hover:text-white transition-all duration-300 font-mono text-sm">About</a>
          <a href="#projects" className="text-white/80 hover:text-white transition-all duration-300 font-mono text-sm">Projects</a>
          <a href="#contact" className="text-white/80 hover:text-white transition-all duration-300 font-mono text-sm">Contact</a>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <a href="#" className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-all">
              <Github size={20} />
            </a>
            <a href="#" className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-all">
              <Linkedin size={20} />
            </a>
          </div>
          
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-all"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
        className="md:hidden mt-4 overflow-hidden"
      >
        <div className="bg-black/50 backdrop-blur-xl border border-white/20 rounded-2xl p-6 space-y-4">
          <a href="#about" className="block text-white/80 hover:text-white font-mono">About</a>
          <a href="#projects" className="block text-white/80 hover:text-white font-mono">Projects</a>
          <a href="#contact" className="block text-white/80 hover:text-white font-mono">Contact</a>
        </div>
      </motion.div>
    </motion.nav>
  )
}