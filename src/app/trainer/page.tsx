"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Search } from "lucide-react";
import { MemberList } from "@/components/trainer/MemberList";

const MOCK_TRAINER_MEMBERS = [
  { id: "1", name: "Rahul Sharma", plan: "Diamond", status: "active", lastSeen: "Today", weight: 85.5, bmi: 24.2 },
  { id: "2", name: "Priya Patel", plan: "Gold", status: "expiring", lastSeen: "Yesterday", weight: 62.1, bmi: 21.5 },
  { id: "3", name: "Amit Singh", plan: "Silver", status: "expired", lastSeen: "Last Week", weight: 92.4, bmi: 28.1 },
];

export default function TrainerDashboard() {
  const [search, setSearch] = useState("");

  const filteredMembers = MOCK_TRAINER_MEMBERS.filter(member => 
    member.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <GlassCard className="!p-4 bg-white/5 border border-white/10">
         <div className="flex items-center space-x-3 px-2 focus-within:text-neon-cyan transition-colors">
            <Search className="w-5 h-5 text-white/50" />
            <input 
              type="text"
              placeholder="Search your assigned members..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent border-none outline-none text-white text-lg placeholder-white/30"
            />
         </div>
      </GlassCard>

      <div>
        <h2 className="text-xl font-heading font-bold text-white mb-4 px-2">Your Clients ({filteredMembers.length})</h2>
        <MemberList members={filteredMembers} />
      </div>
    </div>
  );
}
