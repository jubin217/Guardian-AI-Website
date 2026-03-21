import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial, Stars, Float, Dodecahedron } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Activity, Mic, HandMetal, ArrowRight, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function AnimatedSphere() {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere visible args={[1, 100, 200]} scale={2.5}>
        <MeshDistortMaterial
          color="#3b82f6"
          attach="material"
          distort={0.4}
          speed={1.5}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
}

function AnimatedNode() {
  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
      <Dodecahedron args={[2.5, 0]}>
        <meshStandardMaterial color="#8b5cf6" wireframe={true} />
      </Dodecahedron>
      <Dodecahedron args={[2, 0]}>
        <meshStandardMaterial color="#3b82f6" wireframe={true} opacity={0.5} transparent={true} />
      </Dodecahedron>
    </Float>
  );
}

export default function Landing() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden selection:bg-blue-500/30 font-sans">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-40">
        <Canvas>
          <ambientLight intensity={0.5} />
          <directionalLight position={[2, 5, 2]} intensity={1} color="#3b82f6" />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <AnimatedSphere />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between p-6 lg:px-12 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-purple-500 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)]">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-widest uppercase bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Guardian AI
          </span>
        </div>
        <div>
          {currentUser ? (
            <Link to="/dashboard" className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition-all flex items-center gap-2 font-medium">
              <User className="w-4 h-4" /> Profile & Dashboard
            </Link>
          ) : (
            <Link to="/login" className="px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-400 hover:to-blue-300 transition-all shadow-[0_0_15px_rgba(59,130,246,0.4)] font-medium text-white">
              Login
            </Link>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-8 flex justify-center"
          >
            <div className="px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm font-semibold tracking-wide uppercase backdrop-blur-md">
              V2 AI Core Active
            </div>
          </motion.div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight leading-none drop-shadow-2xl">
            Next-Gen Security <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              Powered by AI
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Real-time fall, gesture, and voice anomaly detection. The ultimate autonomous safeguard system for your peace of mind.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             {currentUser ? (
              <button onClick={() => navigate('/dashboard')} className="group px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-gray-200 transition-all items-center flex gap-2 w-full sm:w-auto justify-center shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                Access Core <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
             ) : (
              <button onClick={() => navigate('/signup')} className="group px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-gray-200 transition-all items-center flex gap-2 w-full sm:w-auto justify-center shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                Get Started <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
             )}
            <a href="#features" className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all w-full sm:w-auto justify-center flex items-center">
              Discover Features
            </a>
          </div>
        </motion.div>
      </main>

      {/* Features Grid */}
      <section id="features" className="relative z-10 py-24 px-6 lg:px-12 bg-black/60 backdrop-blur-3xl border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Core Capabilities</h2>
            <p className="text-gray-400 max-w-xl mx-auto text-lg">Advanced computer vision and audio analytics working in perfect synchrony.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Activity className="w-8 h-8 text-red-500" />}
              title="Instant Fall Detection"
              desc="Sub-second latency detection using advanced pose-estimation heuristics to alert emergency contacts instantly."
              color="from-red-500/10 to-transparent"
              borderColor="border-red-500/20"
              hoverBorder="hover:border-red-500/50"
              glow="group-hover:shadow-[0_0_30px_rgba(239,68,68,0.3)]"
            />
            <FeatureCard 
              icon={<HandMetal className="w-8 h-8 text-blue-500" />}
              title="Gesture Recognition"
              desc="Silent alarms triggered by analyzing specific body gestures like hands-on-chest or crossed arms."
              color="from-blue-500/10 to-transparent"
              borderColor="border-blue-500/20"
              hoverBorder="hover:border-blue-500/50"
              glow="group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
            />
            <FeatureCard 
              icon={<Mic className="w-8 h-8 text-purple-500" />}
              title="Acoustic Intelligence"
              desc="Continuous listening for explicit distress keywords across multiple localized languages."
              color="from-purple-500/10 to-transparent"
              borderColor="border-purple-500/20"
              hoverBorder="hover:border-purple-500/50"
              glow="group-hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]"
            />
          </div>
        </div>
      </section>
      
      {/* AI Node / Architecture Section */}
      <section className="relative z-10 py-32 px-6 lg:px-12 bg-black border-t border-white/5 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <Canvas>
            <ambientLight intensity={0.5} />
            <directionalLight position={[2, 5, 2]} intensity={1} color="#8b5cf6" />
            <AnimatedNode />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.5} />
          </Canvas>
        </div>
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 flex justify-center">
              <div className="px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-semibold tracking-wide uppercase backdrop-blur-md">
                System Architecture
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 drop-shadow-xl">
              Neural Processing Core
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
              Powered by advanced YOLOv8 pose-estimation networks and sophisticated logic engine matrices, processing multi-modal sensor inputs at the edge with near-zero latency.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Developers Section */}
      <section className="relative z-10 py-32 px-6 lg:px-12 bg-black/80 backdrop-blur-3xl border-t border-white/5">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-white drop-shadow-lg">
              Meet The <span className="text-blue-500">Developers</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-lg mb-16">The architectural visionaries behind the Guardian AI ecosystem.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Jubin T Joseph",
              "Muhammed Nabeel Sha A",
              "Rishijith Karthikeyan M",
              "Yedukrishna R"
            ].map((name, index) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15, type: "spring", bounce: 0.4 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="p-[1px] rounded-[2rem] bg-gradient-to-br from-white/10 to-transparent group cursor-default shadow-2xl"
              >
                <div className="bg-gradient-to-b from-[#0f172a] to-[#020617] rounded-[2rem] p-8 h-full border border-white/5 flex flex-col items-center justify-center relative overflow-hidden transition-all duration-300 group-hover:from-[#1e293b] group-hover:to-[#0f172a]">
                  <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Decorative corner accents */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/20 blur-2xl rounded-full" />
                  <div className="absolute bottom-0 left-0 w-16 h-16 bg-purple-500/20 blur-2xl rounded-full" />

                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(59,130,246,0.4)] group-hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] transition-all duration-300 relative z-10 border-2 border-white/10">
                    <User className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-200 group-hover:text-white transition-colors relative z-10">{name}</h3>
                  <div className="mt-4 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 relative z-10">
                    <p className="text-xs text-blue-400 tracking-[0.2em] uppercase font-bold">System Engineer</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 p-12 text-center text-gray-600 bg-[#020617]">
        <div className="flex items-center justify-center gap-3 mb-6 opacity-50">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-500 flex items-center justify-center grayscale">
            <ShieldCheck className="text-white w-4 h-4" />
          </div>
          <span className="text-lg font-black tracking-widest uppercase text-white">Guardian AI</span>
        </div>
        <p className="tracking-widest text-xs font-semibold uppercase text-gray-500 mb-2">Developed for Advanced Real-Time Protection</p>
        <p className="text-sm">© 2026 GUARDIAN AI. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc, color, borderColor, hoverBorder, glow }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={`p-8 rounded-3xl bg-gradient-to-b ${color} border ${borderColor} ${hoverBorder} ${glow} backdrop-blur-xl relative overflow-hidden group transition-all duration-300`}
    >
      <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
        {React.cloneElement(icon, { className: "w-32 h-32 absolute -top-4 -right-4" })}
      </div>
      <div className="w-16 h-16 rounded-2xl bg-black/50 border border-white/10 flex items-center justify-center mb-6 shadow-xl relative z-10">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-3 relative z-10">{title}</h3>
      <p className="text-gray-400 leading-relaxed relative z-10">{desc}</p>
    </motion.div>
  );
}
