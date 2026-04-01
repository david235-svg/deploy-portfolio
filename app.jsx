import { Canvas } from '@react-three/fiber'
import { KeyboardControls } from '@react-three/drei'
import { Leva } from 'leva'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './scenes/Hero'
import Projects from './scenes/Projects'
import About from './scenes/About'
import Contact from './scenes/Contact'
import { Controls } from './utils/controls'

function App() {
  return (
    <>
      <Leva collapsed />
      <KeyboardControls map={Controls}>
        <MotionConfig isStatic>
          <Navbar />
          <main className="w-full h-screen overflow-hidden">
            <Canvas
              shadows
              camera={{ position: [0, 0, 5], fov: 30 }}
              gl={{ preserveDrawingBuffer: true, antialias: false }}
            >
              <color attach="background" args={['#0a0a0a']} />
              <Hero />
              <Projects />
              <About />
              <Contact />
            </Canvas>
          </main>
        </MotionConfig>
      </KeyboardControls>
    </>
  )
}

export default App