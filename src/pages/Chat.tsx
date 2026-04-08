import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Paperclip, FileText, Image as ImageIcon, Bot, User, Loader2 } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Message = {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: string;
  isStructured?: boolean;
};

const SEED_TEXT = `Smart Student AI: Project.
UI Components:
- AI Chatbot: Adding photo, Adding pdf.
- Daily Check: set a daily target for reading which should be altered according to the user, congrats for every hour of study to motivate user, with some stack emojis.
- Time table: 24hrs time table, daily activities and pop up the notification of each hour on the display of the app.
- Profile: User Name, Parent name, Email address, Phone Info, shown on right corner.
- Dashboard: Timer, Break time, Study time, no pop up, alterable Study time and Break time.
- Marks card: add and alter SGPA individually, total 8 sems, calculate cgpa, graphical representation.
- Dark mode, Light mode.`;

export default function Chat() {
  const [messages, setMessages] = useLocalStorage<Message[]>("ss_chat", [
    { id: "1", sender: "ai", content: "Hi! I'm your SmartStudent Copilot. Upload your notes or ask me anything to help you study.", timestamp: new Date().toISOString() }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const addMessage = (content: string, sender: 'user'|'ai', isStructured = false) => {
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      sender,
      content,
      timestamp: new Date().toISOString(),
      isStructured
    }]);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput("");
    addMessage(userMsg, "user");
    simulateAIResponse("I understand you said: " + userMsg + ". I'm a demo bot, but in a real app I would process this intelligently!");
  };

  const simulateAIResponse = (text: string, delay = 1000, isStructured = false) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      addMessage(text, "ai", isStructured);
    }, delay);
  };

  const handleImportSeed = () => {
    addMessage("Please analyze this transcription:\n\n" + SEED_TEXT, "user");
    setIsProcessingFile(true);
    
    setTimeout(() => {
      setIsProcessingFile(false);
      simulateAIResponse(`### Project Analysis Complete 🚀\n\nI've broken down the requirements from your notes into structured tasks:\n\n**Core Features:**\n- **AI Chatbot:** Support for PDFs and Images.\n- **Daily Check:** Customizable target hours, milestone celebrations (🎉🔥📚), progress tracking.\n- **Timetable:** 24h view with hourly notifications.\n- **Marks Card:** 8-semester SGPA input, live CGPA calculation, visual charts.\n\n**Settings & Layout:**\n- **Profile Panel:** Editable fields (Name, Parent, Email, Phone).\n- **Dashboard:** Side-by-side Study/Break timers with inline editing.\n- **Theme:** Dark/Light mode support.\n\nWould you like me to draft a study schedule based on this?`, 1500, true);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-6 h-[calc(100vh-80px)] max-w-5xl flex gap-6">
      {/* Main Chat Area */}
      <div className="flex-1 glass-card rounded-2xl flex flex-col overflow-hidden relative">
        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${msg.sender === 'user' ? 'bg-primary/20 text-primary' : 'bg-secondary text-secondary-foreground border border-white/10'}`}>
                  {msg.sender === 'user' ? <User size={20} /> : <Bot size={20} />}
                </div>
                <div className={`p-4 rounded-2xl ${
                  msg.sender === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                    : 'bg-secondary/50 border border-white/10 rounded-tl-sm'
                }`}>
                  {msg.isStructured ? (
                    <div className="prose prose-sm dark:prose-invert prose-p:leading-relaxed prose-pre:my-0">
                      {msg.content.split('\n').map((line, i) => {
                        if (line.startsWith('###')) return <h3 key={i} className="text-lg font-bold text-primary mb-2 mt-4">{line.replace('###', '')}</h3>;
                        if (line.startsWith('**')) return <p key={i} className="mt-2"><strong className="text-foreground">{line.replace(/\*\*/g, '')}</strong></p>;
                        if (line.startsWith('-')) return <li key={i} className="ml-4">{line.substring(1)}</li>;
                        if (!line.trim()) return <br key={i}/>;
                        return <p key={i}>{line}</p>;
                      })}
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  )}
                  <span className="text-[10px] opacity-50 mt-2 block w-full text-right">
                    {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isProcessingFile && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center border border-white/10">
                <Bot size={20} />
              </div>
              <div className="p-4 rounded-2xl bg-secondary/50 border border-white/10 rounded-tl-sm flex items-center gap-3">
                <Loader2 className="animate-spin text-primary" size={20} />
                <span className="text-sm text-muted-foreground">Parsing document...</span>
              </div>
            </motion.div>
          )}

          {isTyping && !isProcessingFile && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center border border-white/10">
                <Bot size={20} />
              </div>
              <div className="p-4 rounded-2xl bg-secondary/50 border border-white/10 rounded-tl-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '0.2s' }} />
                <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/10 bg-background/50 backdrop-blur-sm">
          <div className="flex gap-2 relative">
            <div className="absolute left-2 top-2 flex gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full">
                <Paperclip size={18} />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full">
                <ImageIcon size={18} />
              </Button>
            </div>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Message SmartStudent AI..."
              className="flex-1 pl-20 pr-12 py-6 rounded-full bg-secondary/50 border-white/10 focus-visible:ring-primary"
            />
            <Button 
              onClick={handleSend}
              disabled={!input.trim()}
              className="absolute right-2 top-1.5 h-9 w-9 rounded-full bg-primary text-primary-foreground hover:scale-105 transition-transform"
              size="icon"
            >
              <Send size={16} className={input.trim() ? "ml-0.5" : ""} />
            </Button>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="w-64 hidden md:flex flex-col gap-4">
        <div className="glass-card rounded-2xl p-4 flex-1">
          <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <Button onClick={handleImportSeed} variant="secondary" className="w-full justify-start text-left h-auto py-3 border border-white/5 hover:border-primary/50 hover:bg-primary/10 transition-all group">
              <FileText className="mr-3 text-primary group-hover:scale-110 transition-transform" size={18} />
              <div className="flex flex-col">
                <span className="font-medium">Import Notes</span>
                <span className="text-xs text-muted-foreground font-normal">Process seed transcription</span>
              </div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
