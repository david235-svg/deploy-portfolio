import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text, Html } from '@react-three/drei'
import { motion } from 'framer-motion'

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack Next.js app with Stripe payments",
    tech: ["Next.js", "Tailwind", "Prisma", "Stripe"],
    link: "#",
    color: "#3b82f6"
  },
  {
    title: "3D Portfolio",
    description: "Interactive Three.js portfolio experience",
    tech: ["React", "Three.js", "React Three Fiber"],
    link: "#",
    color: "#10b981"
  },
  {
    title: "AI Chatbot",
    description: "Real-time conversational AI with OpenAI API",
    tech: ["Node.js", "Socket.io", "OpenAI"],
    link: "#",
    color: "#f59e0b"
  }
]

export default function Projects() {
  return (
    <group position={[0, -2, 0]}>
      {projects.map((project, i) => (
        <ProjectCard key={i} project={project} index={i} />
      ))}
    </group>
  )
}

function ProjectCard({ project, index }) {
  const ref = useRef()
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime + index) * 0.3
      ref.current.position.x = Math.cos(state.clock.elapsedTime + index) * 2
    }
  })

  return (
    <Float rotationIntensity={0.5}>
      <group ref={ref} position={[index * 3 - 3, 0, -4]}>
        <mesh>
          <boxGeometry args={[2, 1.5, 0.1]} />
          <meshStandardMaterial 
            color={project.color}
            metalness={0.8}
            roughness={0.2}
            envMapIntensity={1}
          />
        </mesh>
        
        <Text
          position={[0, 0.8, 0.1]}
          fontSize={0.2}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {project.title}
        </Text>
        
        <Html 
          position={[0, -0.5, 0.1]}
          transform
          wrapperClass="project-card"
          distanceFactor={4}
          zIndexRange={[100, 0]}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1 }}
            className="bg-black/80 backdrop-blur-md p-6 rounded-xl border border-white/20 max-w-sm"
          >
            <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
            <p className="text-gray-300 mb-4 text-sm">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech) => (
                <span key={tech} className="px-3 py-1 bg-white/10 rounded-full text-xs">
                  {tech}
                </span>
              ))}
            </div>
            <a 
              href={project.link}
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium"
            >
              View Project →
            </a>
          </motion.div>
        </Html>
      </group>
    </Float>
  )
}