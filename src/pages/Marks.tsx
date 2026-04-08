import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Download, Upload, TrendingUp } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { defaultMarks } from "@/lib/defaults";
import { computeCGPA } from "@/lib/cgpa";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

export default function Marks() {
  const [marks, setMarks] = useLocalStorage("ss_marks", defaultMarks);
  
  const currentCGPA = useMemo(() => computeCGPA(marks), [marks]);

  const handleUpdateMark = (semIndex: number, field: 'sgpa' | 'credits' | 'active', value: any) => {
    const newMarks = [...marks];
    if (field === 'sgpa') {
      const num = parseFloat(value);
      if (num < 0 || num > 10) return; // Validate
      newMarks[semIndex].sgpa = isNaN(num) ? 0 : num;
    } else if (field === 'credits') {
      const num = parseInt(value);
      newMarks[semIndex].credits = isNaN(num) ? 0 : num;
    } else {
      newMarks[semIndex].active = value;
    }
    setMarks(newMarks);
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(marks));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", "smartstudent_marks.json");
    dlAnchorElem.click();
    toast.success("Marks exported successfully");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const obj = JSON.parse(event.target?.result as string);
        if (Array.isArray(obj) && obj.length === 8 && 'sgpa' in obj[0]) {
          setMarks(obj);
          toast.success("Marks imported successfully");
        } else {
          toast.error("Invalid JSON format");
        }
      } catch (err) {
        toast.error("Failed to parse file");
      }
    };
    reader.readAsText(file);
  };

  const chartData = marks.filter(m => m.active).map(m => ({
    name: `Sem ${m.sem}`,
    sgpa: m.sgpa
  }));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container mx-auto px-4 py-8 max-w-6xl space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight">Academic Performance</h1>
          <p className="text-muted-foreground">Track your SGPA and project your final CGPA.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport} className="border-white/10 bg-background/50 backdrop-blur">
            <Download size={16} className="mr-2" /> Export
          </Button>
          <div className="relative">
            <Button variant="outline" className="border-white/10 bg-background/50 backdrop-blur">
              <Upload size={16} className="mr-2" /> Import
            </Button>
            <input 
              type="file" 
              accept=".json" 
              onChange={handleImport} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
            />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main CGPA Display */}
        <div className="lg:col-span-1 space-y-8">
          <div className="glass-card rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden h-[300px]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-[50px]" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/20 rounded-full blur-[50px]" />
            
            <GraduationCap className="text-primary mb-4" size={48} />
            <div className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-2">Current CGPA</div>
            <motion.div 
              key={currentCGPA}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-white/50 drop-shadow-lg"
            >
              {currentCGPA.toFixed(2)}
            </motion.div>
          </div>

          <div className="glass-card rounded-2xl p-6 h-[250px]">
            <h3 className="font-bold mb-4 flex items-center gap-2"><TrendingUp className="text-primary"/> Performance Trend</h3>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis domain={[0, 10]} stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }} 
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} 
                  />
                  <Bar dataKey="sgpa" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill="hsl(var(--primary))" />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
                No active semesters
              </div>
            )}
          </div>
        </div>

        {/* Semester Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {marks.map((sem, idx) => (
            <motion.div 
              key={sem.sem}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`glass-card rounded-2xl p-5 border transition-all ${sem.active ? 'border-primary/30 bg-primary/5' : 'opacity-60 grayscale'}`}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg">Semester {sem.sem}</h3>
                <Switch 
                  checked={sem.active}
                  onCheckedChange={(val) => handleUpdateMark(idx, 'active', val)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">SGPA (0-10)</Label>
                  <Input 
                    type="number"
                    min="0"
                    max="10"
                    step="0.01"
                    value={sem.sgpa || ''}
                    onChange={(e) => handleUpdateMark(idx, 'sgpa', e.target.value)}
                    disabled={!sem.active}
                    className="bg-background/50 font-mono text-lg font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">Credits</Label>
                  <Input 
                    type="number"
                    min="0"
                    value={sem.credits || ''}
                    onChange={(e) => handleUpdateMark(idx, 'credits', e.target.value)}
                    disabled={!sem.active}
                    className="bg-background/50 font-mono text-lg"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
