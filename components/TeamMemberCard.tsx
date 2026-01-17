import React from 'react';
import { TeamMember } from '../types';

interface TeamMemberCardProps {
  member: TeamMember;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member }) => {
  return (
    <div className="group relative h-[450px] w-full overflow-hidden rounded-xl bg-[#2a2725] shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      {/* Image Container */}
      <div className="h-3/4 w-full overflow-hidden">
        <img
          src={member.image}
          alt={member.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
        />
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#33302e] via-transparent to-transparent opacity-80" />
      </div>

      {/* Content Container */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
            {/* Decorative Line */}
            <div className="mb-3 h-1 w-12 bg-[#936d28] transition-all duration-300 group-hover:w-24"></div>
            
            <h3 className="text-xl font-bold text-[#d4b883]">{member.name}</h3>
            <p className="text-sm font-medium text-white/80">{member.role}</p>
            
            {/* Bio - Revealed on Hover (Desktop) or always visible if preferred, logic here keeps it simple */}
            <p className="mt-2 h-0 overflow-hidden text-xs text-gray-400 opacity-0 transition-all duration-500 group-hover:h-auto group-hover:opacity-100">
            {member.bio}
            </p>
        </div>
      </div>
      
      {/* Border Accent */}
      <div className="absolute inset-0 rounded-xl border-2 border-[#936d28] opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"></div>
    </div>
  );
};

export default TeamMemberCard;
