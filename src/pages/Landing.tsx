import { Link } from "wouter";
import { motion } from "framer-motion";
import { Brain, ArrowRight, LayoutDashboard, MessageSquare, GraduationCap, Calendar } from "lucide-react";
import { useMousePosition } from "@/hooks/useMousePosition";

export default function Landing() {
  const mousePosition = useMousePosition();

  const features = [
    { title: "Dashboard Command", icon: LayoutDashboard, desc: "Manage your study sessions and breaks with precision." },
    { title: "AI Copilot", icon: MessageSquare, desc: "Analyze notes, extract project requirements, and study smarter." },
    { title: "Marks Tracker", icon: GraduationCap, desc: "Calculate your CGPA across 8 semesters instantly." },
    { title: "Smart Timetable", icon: Calendar, desc: "Plan your 24 hours effectively with categorised events." },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative selection:bg-primary/30">
      <div 
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(124, 58, 237, 0.15), transparent 80%)`
        }}
      />
      
      {/* Fixed dots pattern */}
      <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at center, #7C3AED 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

      <nav className="fixed top-0 w-full z-50 p-6 flex justify-between items-center backdrop-blur-sm bg-black/20">
        <div className="flex items-center gap-2 text-xl font-bold">
          <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center text-primary neon-glow">
            <Brain size={20} />
          </div>
          SmartStudent
        </div>
        <Link href="/dashboard" className="px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-md border border-white/10 text-sm font-medium">
          Enter App
        </Link>
      </nav>

      <main className="relative z-10 pt-32 pb-20 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 border border-primary/20"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Next-gen student copilot
          </motion.div>
          
          <motion.h1 
            className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          >
            Study <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-pink-500">Smarter.</span><br/>Not Harder.
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Your ultimate academic command center. AI-powered note analysis, intelligent time tracking, and predictive grade management.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link href="/dashboard" className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white bg-primary rounded-full overflow-hidden transition-all hover:scale-105 neon-glow">
              <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black" />
              <span className="relative flex items-center gap-2">
                Enter Dashboard <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </motion.div>
        </div>

        <div className="mt-40 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + (i * 0.1) }}
              className="glass-card p-6 rounded-2xl hover:bg-white/10 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center mb-4">
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
