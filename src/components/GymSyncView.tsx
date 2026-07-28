import React, { useState } from 'react';
import { Building2, RefreshCw, AlertCircle, CheckCircle2, Clock, Sparkles, MapPin, Search, Users, ChevronRight } from 'lucide-react';
import { GymFacility, GymEquipment, EquipmentCategory } from '../types';

interface GymSyncViewProps {
  gyms: GymFacility[];
  activeGymId: string;
  onSelectGym: (gymId: string) => void;
  onReqAiSwap: (exerciseName: string, category: string) => void;
  onReportEquipmentStatus: (gymId: string, equipmentId: string, newStatus: 'Available' | 'In Use' | 'High Demand') => void;
}

export const GymSyncView: React.FC<GymSyncViewProps> = ({
  gyms,
  activeGymId,
  onSelectGym,
  onReqAiSwap,
  onReportEquipmentStatus
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const activeGym = gyms.find((g) => g.id === activeGymId) || gyms[0];

  const filteredEquipment = activeGym.equipment.filter((eq) => {
    const matchesCat = selectedCategory === 'All' || eq.category === selectedCategory;
    const matchesSearch = eq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          eq.locationArea.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const availableCount = activeGym.equipment.filter((e) => e.busyStatus === 'Available').length;
  const busyCount = activeGym.equipment.length - availableCount;

  return (
    <div className="space-y-5 pb-28">
      {/* Active Gym Selector Banner */}
      <div className="bento-card space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-[10px] text-lime-400 font-bold uppercase tracking-widest">
            <Building2 className="w-4 h-4" />
            <span>Local Gym Sync Hub</span>
          </div>
          <span className="text-[10px] bg-slate-950 text-slate-400 font-mono px-2 py-0.5 rounded-full border border-slate-800">{activeGym.distanceKm} km away</span>
        </div>

        {/* Gym Dropdown List */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {gyms.map((gym) => (
            <button
              key={gym.id}
              onClick={() => onSelectGym(gym.id)}
              className={`p-3 rounded-2xl text-left border transition ${
                gym.id === activeGymId
                  ? 'bg-lime-500/10 border-lime-500/40 text-slate-100 shadow-md'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="font-extrabold text-xs truncate">{gym.name}</div>
              <div className="text-[10px] text-slate-400 truncate mt-0.5">{gym.address}</div>
              <div className="flex items-center justify-between text-[10px] mt-2">
                <span className={gym.occupancyRatePercent > 70 ? 'text-rose-400 font-bold' : 'text-lime-400 font-bold'}>
                  {gym.occupancyRatePercent}% Crowded
                </span>
                <span className="text-slate-500">{gym.equipment.length} Machines</span>
              </div>
            </button>
          ))}
        </div>

        {/* Live Occupancy Status Bar */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-lime-400" />
            <span className="text-slate-300 font-bold">Live Gym Traffic:</span>
            <span className="font-extrabold text-slate-100">{activeGym.occupancyRatePercent}% Capacity</span>
          </div>
          <div className="flex items-center space-x-3 text-[11px]">
            <span className="text-lime-400 font-bold">{availableCount} Free</span>
            <span className="text-rose-400 font-bold">{busyCount} Busy</span>
          </div>
        </div>
      </div>

      {/* Equipment Filters & Search */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-lime-500">Live Equipment Availability</span>
          <span className="text-xs text-slate-400 font-mono">{filteredEquipment.length} items</span>
        </div>

        <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-2xl px-3 py-2 text-xs">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search equipment, e.g., Squat Rack, Cable, Bench..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent w-full text-slate-100 placeholder-slate-500 outline-none"
          />
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          {['All', 'Barbell', 'Dumbbell', 'Machine', 'Cable', 'Treadmill', 'Bicycle'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                selectedCategory === cat
                  ? 'bg-lime-500 text-slate-950 shadow-md'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Equipment List Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filteredEquipment.map((eq) => {
          let statusBadge = 'bg-lime-500/10 text-lime-400 border-lime-500/30';
          if (eq.busyStatus === 'In Use') statusBadge = 'bg-amber-500/10 text-amber-400 border-amber-500/30';
          if (eq.busyStatus === 'High Demand') statusBadge = 'bg-rose-500/10 text-rose-400 border-rose-500/30';

          return (
            <div
              key={eq.id}
              className="bento-card space-y-3 shadow-md hover:border-lime-500/30 transition"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{eq.locationArea}</div>
                  <h4 className="font-extrabold text-sm text-slate-100 mt-0.5">{eq.name}</h4>
                </div>

                <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${statusBadge}`}>
                  {eq.busyStatus}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>{eq.waitTimeMins > 0 ? `Est. Wait: ${eq.waitTimeMins} mins` : 'No Wait Time'}</span>
                </div>
                <span className="font-mono text-[11px]">{eq.count} Units in Gym</span>
              </div>

              {/* Status Reporter & AI Substitute Actions */}
              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                {/* Crowdsourced status toggle */}
                <div className="flex items-center space-x-1">
                  <span className="text-[10px] text-slate-500">Report:</span>
                  <button
                    onClick={() => onReportEquipmentStatus(activeGym.id, eq.id, 'Available')}
                    className="px-2 py-0.5 bg-lime-500/10 hover:bg-lime-500/20 text-lime-400 font-bold text-[10px] rounded-lg border border-lime-500/30"
                  >
                    Free
                  </button>
                  <button
                    onClick={() => onReportEquipmentStatus(activeGym.id, eq.id, 'In Use')}
                    className="px-2 py-0.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 font-bold text-[10px] rounded-lg border border-amber-500/30"
                  >
                    Busy
                  </button>
                </div>

                {/* AI Swap Trigger */}
                {eq.busyStatus !== 'Available' && (
                  <button
                    onClick={() => onReqAiSwap(eq.name, eq.category)}
                    className="flex items-center space-x-1 text-[11px] text-amber-300 hover:text-amber-200 font-bold"
                  >
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    <span>AI Substitute</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
