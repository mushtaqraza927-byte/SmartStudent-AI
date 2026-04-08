import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, Clock, Brain, Zap } from "lucide-react";
import { useTimer } from "@/hooks/useTimer";
import { TimerRing } from "@/components/shared/TimerRing";
import { ConfettiEffect } from "@/components/shared/ConfettiEffect";

function TimerCard({ 
  title, 
  icon: Icon, 
  initialMinutes, 
  color 
}: { 
  title: string, 
  icon: any, 
  initialMinutes: number,
  color: string
}) {
  const { seconds, isActive, toggle, reset, setDuration, progress, originalSeconds } = useTimer(initialMinutes * 60);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(initialMinutes.toString());
  const [showConfetti, setShowConfetti] = useState(false);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const timeString = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  // Milestone check
  if (isActive && seconds > 0 && seconds % (15 * 60) === 0 && !showConfetti) {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2000);
  }

  const handleSaveEdit = () => {
    const val = parseInt(editValue, 10);
    if (!isNaN(val) && val > 0) {
      setDuration(val * 60);
    } else {
      setEditValue(Math.floor(originalSeconds / 60).toString());
    }
    setIsEditing(false);
  };

  return (
    <div className="glass-card rounded-3xl p-6 relative overflow-hidden group">
      <ConfettiEffect trigger={showConfetti} />
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-2 rounded-xl bg-opacity-20`} style={{ backgroundColor: `${color}33`, color }}>
          <Icon size={20} />
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
      </div>

      <div className="flex justify-center mb-8">
        <TimerRing progress={progress} color={color} size={220}>
          {isEditing ? (
            <input
              type="number"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleSaveEdit}
              onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()}
              className="text-5xl font-black text-center bg-transparent w-32 border-b-2 border-primary focus:outline-none"
              autoFocus
            />
          ) : (
            <button 
              onClick={() => { if(!isActive) setIsEditing(true); }}
              className="text-6xl font-black tabular-nums tracking-tighter hover:opacity-80 transition-opacity"
              disabled={isActive}
            >
              {timeString}
            </button>
          )}
          <span className="text-muted-foreground text-sm font-medium mt-2 tracking-widest uppercase">
            {progress === 100 ? "COMPLETED" : isActive ? "IN PROGRESS" : "READY"}
          </span>
        </TimerRing>
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={toggle}
          className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground hover:scale-105 transition-transform shadow-lg neon-glow"
        >
          {isActive ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
        </button>
        <button
          onClick={reset}
          className="flex items-center justify-center w-14 h-14 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
        >
          <RotateCcw size={20} />
        </button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container mx-auto px-4 py-8 max-w-6xl space-y-8"
    >
      <div className="flex flex-col gap-2 mb-8">
        <h1 className="text-4xl font-black tracking-tight">Command Center</h1>
        <p className="text-muted-foreground text-lg">Focus on your goals. We'll handle the time.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <TimerCard 
            title="Study Timer" 
            icon={Brain} 
            initialMinutes={45} 
            color="hsl(var(--primary))" 
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <TimerCard 
            title="Break Timer" 
            icon={Zap} 
            initialMinutes={10} 
            color="#3B82F6" 
          />
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card rounded-2xl p-6"
      >
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Clock className="text-primary" /> Today's Summary
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Focused Time", value: "3h 45m" },
            { label: "Breaks Taken", value: "45m" },
            { label: "Sessions", value: "5" },
            { label: "Productivity", value: "92%" }
          ].map((stat, i) => (
            <div key={i} className="p-4 rounded-xl bg-background/40 border border-white/5">
              <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
