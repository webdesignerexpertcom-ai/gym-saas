"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Trash2, PlusCircle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

interface Note {
  id: string;
  date: string;
  text: string;
}

export function NoteEditor({ memberId }: { memberId: string }) {
  const [notes, setNotes] = useState<Note[]>([
    { id: "1", date: "Today, 10:30 AM", text: "Client struggled with deadlift form. Lowered weight to 60kg. Focus on hip hinge next session." },
    { id: "2", date: "Mar 20, 08:15 AM", text: "Great stamina today. Completed 5k run in 25 mins. Advised more protein intake." }
  ]);
  const [newNote, setNewNote] = useState("");

  const handleSave = () => {
    if (!newNote.trim()) return;

    setNotes([{
      id: Date.now().toString(),
      date: "Just now",
      text: newNote
    }, ...notes]);

    setNewNote("");
    toast.success("Note saved successfully!");
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this note?")) {
      setNotes(notes.filter(n => n.id !== id));
      toast("Note deleted", { icon: "🗑️" });
    }
  };

  return (
    <div className="space-y-4">
      <Toaster position="bottom-center" />
      
      <GlassCard className="!p-4 bg-white/5">
        <textarea
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Write an observation, workout summary, or diet feedback..."
          className="w-full h-32 bg-black/20 text-white placeholder-white/40 p-4 outline-none border border-white/10 rounded-xl resize-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all text-sm mb-4"
        />
        <div className="flex justify-between items-center">
           <button 
             onClick={() => setNewNote("")}
             className="text-xs text-white/50 hover:text-white transition-colors"
           >
             Clear Selection
           </button>
           <button 
             onClick={handleSave}
             disabled={!newNote.trim()}
             className="btn-primary min-h-[44px] flex items-center space-x-2 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
           >
             <PlusCircle className="w-5 h-5" />
             <span>Save Note →</span>
           </button>
        </div>
      </GlassCard>

      <div className="space-y-3 mt-8">
        <AnimatePresence>
          {notes.length === 0 ? (
             <div className="text-center text-white/40 italic py-8 border border-dashed border-white/20 rounded-xl">
               No notes recorded for this client yet.
             </div>
          ) : notes.map((note) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              layout
            >
              <GlassCard className="!p-4 border-l-2 border-l-deep-blue group relative pr-12">
                <div className="flex items-center space-x-2 text-xs font-mono text-neon-cyan mb-2">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{note.date}</span>
                </div>
                <p className="text-white/80 text-sm leading-relaxed">{note.text}</p>
                <button 
                  onClick={() => handleDelete(note.id)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-white/20 hover:text-danger-red hover:bg-danger-red/10 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
