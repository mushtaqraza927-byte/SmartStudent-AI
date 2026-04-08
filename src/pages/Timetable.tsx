import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Plus, Trash2, Edit } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { defaultTimetable } from "@/lib/defaults";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function Timetable() {
  const [events, setEvents] = useLocalStorage("ss_timetable", defaultTimetable);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Scroll to current hour on load
  useEffect(() => {
    if (containerRef.current) {
      const currentHour = new Date().getHours();
      const scrollTo = Math.max(0, currentHour - 2) * 80; // 80px per hour row
      containerRef.current.scrollTo({ top: scrollTo, behavior: 'smooth' });
    }
  }, []);

  const hours = Array.from({ length: 24 }).map((_, i) => i);

  const handleSaveEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newEvent = {
      id: editingEvent?.id || Date.now().toString(),
      title: formData.get("title") as string,
      startHour: parseInt(formData.get("startHour") as string),
      endHour: parseInt(formData.get("endHour") as string),
      color: formData.get("color") as string,
      category: formData.get("category") as string,
    };

    if (newEvent.startHour >= newEvent.endHour) {
      toast.error("End time must be after start time");
      return;
    }

    if (editingEvent) {
      setEvents(events.map(ev => ev.id === newEvent.id ? newEvent : ev));
      toast.success("Event updated");
    } else {
      setEvents([...events, newEvent]);
      toast.success("Event created");
    }
    setIsModalOpen(false);
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter(ev => ev.id !== id));
    setIsModalOpen(false);
    toast.success("Event deleted");
  };

  const currentHourFloat = currentTime.getHours() + (currentTime.getMinutes() / 60);

  const testNotification = () => {
    const currentHourEvent = events.find(ev => 
      currentTime.getHours() >= ev.startHour && 
      currentTime.getHours() < ev.endHour
    );
    
    if (currentHourEvent) {
      toast(`⏰ Current Activity: ${currentHourEvent.title}`, {
        description: `Scheduled until ${currentHourEvent.endHour}:00`,
        icon: <Clock />,
      });
    } else {
      toast.info("No activity scheduled for this hour.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl h-[calc(100vh-80px)] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-black tracking-tight">24-Hour Timetable</h1>
          <p className="text-muted-foreground">Plan your day, own your time.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={testNotification} className="border-primary text-primary hover:bg-primary/10">
            Test Notification
          </Button>
          <Button onClick={() => { setEditingEvent(null); setIsModalOpen(true); }} className="neon-glow">
            <Plus className="mr-2" size={16} /> Add Event
          </Button>
        </div>
      </div>

      <div 
        ref={containerRef}
        className="flex-1 glass-card rounded-2xl overflow-y-auto relative p-6 hide-scrollbar"
      >
        <div className="relative min-h-[1920px]"> {/* 24 * 80px */}
          {/* Current Time Line */}
          <div 
            className="absolute left-0 right-0 z-20 flex items-center pointer-events-none transition-all duration-1000"
            style={{ top: `${currentHourFloat * 80}px` }}
          >
            <div className="w-16 text-right pr-4 text-xs font-bold text-destructive">
              {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="w-2 h-2 rounded-full bg-destructive shadow-[0_0_10px_rgba(239,68,68,1)]" />
            <div className="flex-1 h-[1px] bg-destructive/50" />
          </div>

          {/* Hour Rows */}
          {hours.map(hour => (
            <div key={hour} className="absolute w-full h-[80px] border-t border-white/5 flex group" style={{ top: `${hour * 80}px` }}>
              <div className="w-16 shrink-0 text-right pr-4 py-2 text-sm text-muted-foreground font-medium sticky left-0 bg-background/50 backdrop-blur-sm z-10">
                {hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`}
              </div>
              <div 
                className="flex-1 relative cursor-pointer hover:bg-white/5 transition-colors"
                onClick={() => {
                  setEditingEvent({ startHour: hour, endHour: hour + 1 });
                  setIsModalOpen(true);
                }}
              >
                <div className="opacity-0 group-hover:opacity-100 absolute inset-0 flex items-center justify-center text-muted-foreground">
                  <Plus size={24} />
                </div>
              </div>
            </div>
          ))}

          {/* Events */}
          {events.map(event => {
            const height = (event.endHour - event.startHour) * 80;
            const top = event.startHour * 80;
            
            const colorMap: Record<string, string> = {
              blue: "bg-blue-500/20 border-blue-500/50 text-blue-200",
              purple: "bg-purple-500/20 border-purple-500/50 text-purple-200",
              green: "bg-emerald-500/20 border-emerald-500/50 text-emerald-200",
              orange: "bg-orange-500/20 border-orange-500/50 text-orange-200",
              red: "bg-red-500/20 border-red-500/50 text-red-200",
            };

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`absolute left-[70px] right-4 rounded-xl border p-3 cursor-pointer shadow-lg backdrop-blur-md transition-transform hover:scale-[1.01] ${colorMap[event.color] || colorMap.blue} z-10`}
                style={{ top: `${top + 4}px`, height: `${height - 8}px` }}
                onClick={(e) => {
                  e.stopPropagation();
                  setEditingEvent(event);
                  setIsModalOpen(true);
                }}
              >
                <div className="font-bold text-sm">{event.title}</div>
                <div className="text-xs opacity-70">
                  {event.startHour}:00 - {event.endHour}:00 | {event.category}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="glass-card border-white/10 sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editingEvent?.id ? "Edit Event" : "Create Event"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveEvent} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" defaultValue={editingEvent?.title} required className="bg-background/50" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startHour">Start Time</Label>
                <Select name="startHour" defaultValue={editingEvent?.startHour?.toString()}>
                  <SelectTrigger className="bg-background/50">
                    <SelectValue placeholder="Start" />
                  </SelectTrigger>
                  <SelectContent>
                    {hours.map(h => <SelectItem key={h} value={h.toString()}>{h}:00</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="endHour">End Time</Label>
                <Select name="endHour" defaultValue={editingEvent?.endHour?.toString()}>
                  <SelectTrigger className="bg-background/50">
                    <SelectValue placeholder="End" />
                  </SelectTrigger>
                  <SelectContent>
                    {hours.map(h => <SelectItem key={h} value={h.toString()}>{h}:00</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input id="category" name="category" defaultValue={editingEvent?.category || "Study"} className="bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="color">Color</Label>
                <Select name="color" defaultValue={editingEvent?.color || "blue"}>
                  <SelectTrigger className="bg-background/50">
                    <SelectValue placeholder="Color" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="blue">Blue</SelectItem>
                    <SelectItem value="purple">Purple</SelectItem>
                    <SelectItem value="green">Green</SelectItem>
                    <SelectItem value="orange">Orange</SelectItem>
                    <SelectItem value="red">Red</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <DialogFooter className="mt-6 flex justify-between items-center w-full sm:justify-between">
              {editingEvent?.id ? (
                <Button type="button" variant="destructive" size="icon" onClick={() => handleDeleteEvent(editingEvent.id)}>
                  <Trash2 size={16} />
                </Button>
              ) : <div/>}
              <div className="flex gap-2">
                <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                <Button type="submit">Save Event</Button>
              </div>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
