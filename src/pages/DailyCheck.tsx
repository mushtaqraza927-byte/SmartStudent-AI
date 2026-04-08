import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, TrendingUp, Calendar, Zap, Edit2, Check, Brain } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { defaultDailyCheck } from "@/lib/defaults";
import { TimerRing } from "@/components/shared/TimerRing";
import { ConfettiEffect } from "@/components/shared/ConfettiEffect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function DailyCheck() {
  const [data, setData] = useLocalStorage("ss_daily_check", defaultDailyCheck);
  const [isEditingTarget, setIsEditingTarget] = useState(false);
  const [editTarget, setEditTarget] = useState(data.targetHours.toString());
  const [showConfetti, setShowConfetti] = useState(false);
  const [emojis, setEmojis] = useState<string[]>([]);

  // Calculate current day's progress
  const todayStr = new Date().toISOString().split('T')[0];
  const todayEntry = data.history.find(h => h.date === todayStr);
  const hoursCompleted = todayEntry ? todayEntry.hoursCompleted : 0;
  
  const progress = Math.min((hoursCompleted / data.targetHours) * 100, 100);

  const handleSaveTarget = () => {
    const val = parseFloat(editTarget);
    if (!isNaN(val) && val > 0) {
      setData({ ...data, targetHours: val });
    } else {
      setEditTarget(data.targetHours.toString());
    }
    setIsEditingTarget(false);
  };

  const handleAddHour = () => {
    const newHours = hoursCompleted + 1;
    const newHistory = [...data.history];
    const todayIdx = newHistory.findIndex(h => h.date === todayStr);
    
    if (todayIdx >= 0) {
      newHistory[todayIdx] = { date: todayStr, hoursCompleted: newHours };
    } else {
      newHistory.push({ date: todayStr, hoursCompleted: newHours });
    }

    setData({ ...data, history: newHistory });

    // Milestone celebrations
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2000);
    toast.success(`🎉 Congrats — ${newHours} hour(s) completed!`);
    
    const possibleEmojis = ["🔥", "📚", "🧠", "⚡", "🎯"];
    setEmojis(prev => [...prev, possibleEmojis[newHours % possibleEmojis.length]]);
  };

  // Check for auto-adjustment suggestion
  const last3Days = data.history.slice(-3);
  let showSuggestion = false;
  if (last3Days.length === 3) {
    const avgCompleted = last3Days.reduce((sum, d) => sum + d.hoursCompleted, 0) / 3;
    if (avgCompleted < data.targetHours * 0.7) {
      showSuggestion = true;
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container mx-auto px-4 py-8 max-w-4xl"
    >
      <ConfettiEffect trigger={showConfetti} />

      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Main Tracker Card */}
        <div className="w-full md:w-1/2 glass-card rounded-3xl p-8 flex flex-col items-center relative overflow-hidden">
          <h2 className="text-2xl font-bold mb-8 w-full text-center flex items-center justify-center gap-2">
            <Target className="text-primary" /> Daily Reading Target
          </h2>

          <TimerRing progress={progress} size={280} strokeWidth={16} color="hsl(var(--primary))">
            <div className="text-6xl font-black">{hoursCompleted}</div>
            <div className="text-muted-foreground text-sm font-bold uppercase tracking-widest mt-2 flex items-center gap-1">
              / {isEditingTarget ? (
                <Input 
                  value={editTarget}
                  onChange={(e) => setEditTarget(e.target.value)}
                  onBlur={handleSaveTarget}
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveTarget()}
                  className="w-16 h-6 text-center px-1 inline-block bg-background"
                  autoFocus
                />
              ) : (
                <span onClick={() => setIsEditingTarget(true)} className="cursor-pointer hover:text-primary transition-colors flex items-center gap-1">
                  {data.targetHours} HOURS <Edit2 size={12} />
                </span>
              )}
            </div>
          </TimerRing>

          <div className="mt-8 flex gap-4">
            <Button onClick={handleAddHour} className="rounded-full px-8 py-6 text-lg shadow-lg neon-glow hover:scale-105 transition-transform" data-testid="btn-add-hour">
              <Zap className="mr-2" /> +1 Hour Study
            </Button>
          </div>

          {/* Emoji Stack */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-2 h-10">
            <AnimatePresence>
              {emojis.map((emoji, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20, scale: 0 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="text-2xl drop-shadow-lg"
                >
                  {emoji}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* History & Insights */}
        <div className="w-full md:w-1/2 space-y-6">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="text-primary" /> Last 7 Days
            </h3>
            
            <div className="flex items-end justify-between h-40 gap-2">
              {data.history.slice(-7).map((day, idx) => {
                const dayProgress = Math.min((day.hoursCompleted / data.targetHours) * 100, 100);
                return (
                  <div key={idx} className="flex flex-col items-center gap-2 flex-1 group">
                    <div className="text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity text-primary">
                      {day.hoursCompleted}h
                    </div>
                    <div className="w-full bg-secondary rounded-t-sm rounded-b-sm overflow-hidden relative" style={{ height: '120px' }}>
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${dayProgress}%` }}
                        transition={{ duration: 1, delay: idx * 0.1, type: "spring" }}
                        className={`absolute bottom-0 w-full rounded-sm ${dayProgress >= 100 ? 'bg-primary neon-glow' : 'bg-primary/50'}`}
                      />
                    </div>
                    <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                      {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {showSuggestion && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-primary/10 border border-primary/20 rounded-2xl p-4 flex gap-4 items-start"
            >
              <div className="bg-primary/20 p-2 rounded-full text-primary shrink-0">
                <Brain size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm mb-1">Smart Adjustment Suggestion</h4>
                <p className="text-sm text-muted-foreground mb-3">You've hit less than 70% of your target recently. Setting a more achievable goal can boost motivation.</p>
                <Button size="sm" variant="outline" onClick={() => { setEditTarget("4"); setIsEditingTarget(true); }}>
                  Adjust Target
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
