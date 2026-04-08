import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Mail, Phone, Edit2, Check, LogOut, Camera } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { defaultUser } from "@/lib/defaults";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ProfilePanel({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [user, setUser] = useLocalStorage("ss_user", defaultUser);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(user);

  const handleSave = () => {
    setUser(editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm(user);
    setIsEditing(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
            data-testid="profile-backdrop"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-sm glass-card bg-background/90 z-50 border-l shadow-2xl flex flex-col"
            data-testid="profile-panel"
          >
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-xl font-bold">Profile</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-md hover:bg-white/10 text-muted-foreground transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label="Close profile"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="flex flex-col items-center gap-4">
                <div className="relative group">
                  <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-primary text-3xl font-bold neon-glow border-2 border-primary/50 overflow-hidden">
                    {user.avatar ? (
                      <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      user.name.charAt(0).toUpperCase()
                    )}
                  </div>
                  {isEditing && (
                    <button className="absolute bottom-0 right-0 p-2 bg-primary text-primary-foreground rounded-full shadow-lg hover:scale-105 transition-transform" aria-label="Upload photo">
                      <Camera size={16} />
                    </button>
                  )}
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold">{user.name}</h3>
                  <p className="text-muted-foreground">Student</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Personal Info</h4>
                  {!isEditing ? (
                    <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)} className="h-8 text-primary" data-testid="button-edit-profile">
                      <Edit2 size={14} className="mr-2" /> Edit
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={handleCancel} className="h-8">Cancel</Button>
                      <Button size="sm" onClick={handleSave} className="h-8" data-testid="button-save-profile">
                        <Check size={14} className="mr-2" /> Save
                      </Button>
                    </div>
                  )}
                </div>

                <div className="space-y-4 bg-card/30 rounded-xl p-4 border">
                  {isEditing ? (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          value={editForm.name}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          className="bg-background/50"
                          data-testid="input-profile-name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="parentName">Parent's Name</Label>
                        <Input
                          id="parentName"
                          value={editForm.parentName}
                          onChange={(e) => setEditForm({ ...editForm, parentName: e.target.value })}
                          className="bg-background/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={editForm.email}
                          onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                          className="bg-background/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          value={editForm.phone}
                          onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                          className="bg-background/50"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-3">
                        <User className="text-primary/70" size={18} />
                        <div>
                          <p className="text-xs text-muted-foreground">Parent's Name</p>
                          <p className="text-sm font-medium">{user.parentName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="text-primary/70" size={18} />
                        <div>
                          <p className="text-xs text-muted-foreground">Email</p>
                          <p className="text-sm font-medium">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="text-primary/70" size={18} />
                        <div>
                          <p className="text-xs text-muted-foreground">Phone</p>
                          <p className="text-sm font-medium">{user.phone}</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="p-4 border-t">
              <Button variant="destructive" className="w-full" onClick={() => window.location.href = "/"} data-testid="button-logout">
                <LogOut size={16} className="mr-2" /> Log Out
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
