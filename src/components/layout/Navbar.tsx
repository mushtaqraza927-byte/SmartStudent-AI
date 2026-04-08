import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Brain, LayoutDashboard, MessageSquare, CheckCircle, Calendar, GraduationCap, Sun, Moon, User } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export function Navbar({ onToggleProfile }: { onToggleProfile: () => void }) {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/chat", label: "Chat", icon: MessageSquare },
    { href: "/daily-check", label: "Daily Check", icon: CheckCircle },
    { href: "/timetable", label: "Timetable", icon: Calendar },
    { href: "/marks", label: "Marks", icon: GraduationCap },
  ];

  return (
    <motion.header
      className={`sticky top-0 z-40 w-full backdrop-blur-md border-b transition-all duration-300 ${
        scrolled ? "bg-background/80 py-2 border-border" : "bg-background/50 py-4 border-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ stiffness: 300, damping: 30 }}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2 group outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md p-1">
          <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform neon-glow">
            <Brain size={20} />
          </div>
          <span className="font-bold text-lg hidden sm:block">SmartStudent</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => {
            const isActive = location === link.href;
            return (
              <Link key={link.href} href={link.href} className="outline-none">
                <span
                  data-testid={`nav-${link.label.toLowerCase().replace(" ", "-")}`}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive ? "bg-primary/10 text-primary neon-glow" : "text-muted-foreground"
                  }`}
                >
                  <link.icon size={18} />
                  <span className="hidden md:block">{link.label}</span>
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-lg text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary outline-none"
            aria-label="Toggle theme"
            data-testid="button-theme-toggle"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            onClick={onToggleProfile}
            className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary hover:scale-110 transition-transform focus-visible:ring-2 focus-visible:ring-primary outline-none"
            aria-label="Open profile"
            data-testid="button-profile-toggle"
          >
            <User size={18} />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
