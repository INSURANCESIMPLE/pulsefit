import React, { useState } from 'react';
import { 
  X, User, Target, Scale, Ruler, HeartPulse, Bell, 
  Volume2, ShieldCheck, Check, RotateCcw, Building2, Sparkles
} from 'lucide-react';
import { UserProfile, GymFacility } from '../types';

interface UserSettingsModalProps {
  userProfile: UserProfile;
  gyms: GymFacility[];
  onSaveProfile: (updatedProfile: UserProfile) => void;
  onClose: () => void;
}

export const UserSettingsModal: React.FC<UserSettingsModalProps> = ({
  userProfile,
  gyms,
  onSaveProfile,
  onClose
}) => {
  const [formData, setFormData] = useState<UserProfile>({ ...userProfile });
  const [unitSystem, setUnitSystem] = useState<'lbs' | 'kg'>('lbs');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Conversion helpers
  const displayWeight = unitSystem === 'lbs'
    ? Math.round(formData.weightKg * 2.20462)
    : formData.weightKg;

  const handleWeightChange = (val: number) => {
    const weightInKg = unitSystem === 'lbs' ? Math.round(val / 2.20462) : val;
    setFormData((prev) => ({ ...prev, weightKg: Math.max(1, weightInKg) }));
  };

  const handleFocusAreaToggle = (area: string) => {
    const current = formData.focusAreas || [];
    const updated = current.includes(area)
      ? current.filter((a) => a !== area)
      : [...current, area];
    setFormData((prev) => ({ ...prev, focusAreas: updated }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  const FOCUS_AREAS_OPTIONS = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Cardio'];
  const GOAL_OPTIONS = [
    'Build Strength & Hypertrophy',
    'Fat Loss & Conditioning',
    'Athletic Endurance',
    'General Fitness & Longevity',
    'Powerlifting Focus'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl p-5 sm:p-6 shadow-2xl text-slate-100 my-8 space-y-5 relative">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-lime-500/10 text-lime-400 rounded-2xl border border-lime-500/30">
              <User className="w-6 h-6 text-lime-400" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-100">User Profile & App Settings</h2>
              <p className="text-xs text-slate-400">Customize personal metrics, goals, audio & device preferences</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-100 bg-slate-950 hover:bg-slate-800 rounded-2xl border border-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Section 1: Basic Profile Details */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-lime-400 font-mono flex items-center space-x-1.5">
              <User className="w-3.5 h-3.5" />
              <span>Personal Information</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-1">Display Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-lime-500 rounded-xl px-3 py-2 text-xs text-slate-100 outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-1">Primary Fitness Goal</label>
                <select
                  value={formData.goal}
                  onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-lime-500 rounded-xl px-3 py-2 text-xs text-slate-100 outline-none transition"
                >
                  {GOAL_OPTIONS.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Metrics: Weight, Distance Unit, Height, Age, Body Fat */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-1">
              {/* Unit Toggle & Weight */}
              <div className="bg-slate-950 p-2.5 rounded-2xl border border-slate-800/80 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400">Weight</span>
                  <div className="flex bg-slate-900 rounded p-0.5 text-[9px] font-mono font-bold">
                    <button
                      type="button"
                      onClick={() => setUnitSystem('lbs')}
                      className={`px-1 rounded ${unitSystem === 'lbs' ? 'bg-lime-500 text-slate-950' : 'text-slate-400'}`}
                    >
                      lbs
                    </button>
                    <button
                      type="button"
                      onClick={() => setUnitSystem('kg')}
                      className={`px-1 rounded ${unitSystem === 'kg' ? 'bg-lime-500 text-slate-950' : 'text-slate-400'}`}
                    >
                      kg
                    </button>
                  </div>
                </div>
                <input
                  type="number"
                  value={displayWeight}
                  onChange={(e) => handleWeightChange(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs font-mono font-bold text-slate-100 outline-none"
                  min={20}
                  max={500}
                />
              </div>

              {/* Distance Unit */}
              <div className="bg-slate-950 p-2.5 rounded-2xl border border-slate-800/80 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 block">Distance Unit</span>
                <div className="flex bg-slate-900 rounded p-1 text-[10px] font-mono font-bold justify-between">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, distanceUnit: 'mi' })}
                    className={`flex-1 py-0.5 rounded text-center transition ${
                      (formData.distanceUnit || 'mi') === 'mi' ? 'bg-lime-500 text-slate-950' : 'text-slate-400'
                    }`}
                  >
                    Miles
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, distanceUnit: 'km' })}
                    className={`flex-1 py-0.5 rounded text-center transition ${
                      formData.distanceUnit === 'km' ? 'bg-lime-500 text-slate-950' : 'text-slate-400'
                    }`}
                  >
                    KM
                  </button>
                </div>
              </div>

              {/* Height */}
              <div className="bg-slate-950 p-2.5 rounded-2xl border border-slate-800/80 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 block">Height (cm)</span>
                <input
                  type="number"
                  value={formData.heightCm}
                  onChange={(e) => setFormData({ ...formData, heightCm: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs font-mono font-bold text-slate-100 outline-none"
                  min={100}
                  max={250}
                />
              </div>

              {/* Age */}
              <div className="bg-slate-950 p-2.5 rounded-2xl border border-slate-800/80 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 block">Age</span>
                <input
                  type="number"
                  value={formData.age || 28}
                  onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs font-mono font-bold text-slate-100 outline-none"
                  min={12}
                  max={100}
                />
              </div>

              {/* Body Fat % */}
              <div className="bg-slate-950 p-2.5 rounded-2xl border border-slate-800/80 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 block">Body Fat %</span>
                <input
                  type="number"
                  value={formData.bodyFatPercent || 15}
                  onChange={(e) => setFormData({ ...formData, bodyFatPercent: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs font-mono font-bold text-slate-100 outline-none"
                  min={3}
                  max={60}
                />
              </div>
            </div>
          </div>

          {/* Section 2: Target Focus Muscle Groups */}
          <div className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-lime-400 font-mono flex items-center space-x-1.5">
              <Target className="w-3.5 h-3.5" />
              <span>Target Muscle Group Priorities</span>
            </h3>

            <div className="flex flex-wrap gap-1.5">
              {FOCUS_AREAS_OPTIONS.map((area) => {
                const isSelected = (formData.focusAreas || []).includes(area);
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => handleFocusAreaToggle(area)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                      isSelected
                        ? 'bg-lime-500/20 text-lime-400 border-lime-500/50'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {isSelected ? '✓ ' : '+ '}{area}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Gym Facility & App Preferences */}
          <div className="space-y-3 pt-1 border-t border-slate-800/80">
            <h3 className="text-xs font-black uppercase tracking-wider text-lime-400 font-mono flex items-center space-x-1.5">
              <Building2 className="w-3.5 h-3.5" />
              <span>Home Gym & Audio/Haptics</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-1">Active Gym Facility</label>
                <select
                  value={formData.activeGymId}
                  onChange={(e) => setFormData({ ...formData, activeGymId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-lime-500 rounded-xl px-3 py-2 text-xs text-slate-100 outline-none transition"
                >
                  {gyms.map((g) => (
                    <option key={g.id} value={g.id}>{g.name}</option>
                  ))}
                </select>
              </div>

              {/* Toggles */}
              <div className="space-y-2 pt-1">
                <label className="flex items-center justify-between p-2 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer text-xs">
                  <span className="flex items-center space-x-2 text-slate-200">
                    <Volume2 className="w-4 h-4 text-lime-400" />
                    <span>Rest Timer Beep Sound</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={formData.restTimerSound}
                    onChange={(e) => setFormData({ ...formData, restTimerSound: e.target.checked })}
                    className="accent-lime-500 w-4 h-4 rounded"
                  />
                </label>

                <label className="flex items-center justify-between p-2 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer text-xs">
                  <span className="flex items-center space-x-2 text-slate-200">
                    <HeartPulse className="w-4 h-4 text-rose-400" />
                    <span>Haptic Feedback on Completion</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={formData.hapticFeedback}
                    onChange={(e) => setFormData({ ...formData, hapticFeedback: e.target.checked })}
                    className="accent-lime-500 w-4 h-4 rounded"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Save Action Bar */}
          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-slate-200 bg-slate-950 hover:bg-slate-800 border border-slate-800 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-xs font-black bg-lime-500 hover:bg-lime-400 text-slate-950 shadow-lg shadow-lime-950/50 flex items-center space-x-1.5 transition active:scale-95"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Settings Saved!</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Save Profile Settings</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
