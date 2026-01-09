'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profilesList } from '@/lib/agents/clients/profile-list';
import { ClientProfile } from '@/lib/schemas/types';

interface VoiceProfilePickerProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export function VoiceProfilePicker({ selectedId, onSelect }: VoiceProfilePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedProfile = profilesList.find((p) => p.id === selectedId) || profilesList[0];

  const filteredProfiles = profilesList.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.brandVoice.tone.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2 ml-1">
        Select Voice Profile
      </label>

      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-white border border-zinc-200 rounded-xl hover:border-zinc-300 transition-all text-left shadow-sm group"
      >
        <div className="flex flex-col">
          <span className="font-semibold text-sm text-zinc-900">{selectedProfile.name}</span>
          <span className="text-xs text-zinc-400 truncate max-w-[200px] sm:max-w-md">
            {selectedProfile.brandVoice.tone}
          </span>
        </div>
        <div className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
          <svg className="w-5 h-5 text-zinc-400 group-hover:text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute z-[10] bottom-0 mt-2 w-full bg-white border border-zinc-200 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[400px]"
          >
            {/* Search Input */}
            <div className="p-3 border-b border-zinc-100 flex items-center gap-2 bg-zinc-50/50">
              <svg className="w-4 h-4 text-zinc-400 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search profiles..."
                className="w-full bg-transparent border-none focus:ring-0 text-sm py-1 placeholder:text-zinc-400 outline-none"
                autoFocus
              />
            </div>

            {/* List */}
            <div className="overflow-y-auto py-2 custom-scrollbar">
              {filteredProfiles.length > 0 ? (
                filteredProfiles.map((profile) => (
                  <button
                    key={profile.id}
                    onClick={() => {
                      onSelect(profile.id);
                      setIsOpen(false);
                      setSearch('');
                    }}
                    className={`w-full flex flex-col gap-0.5 px-4 py-3 text-left transition-colors border-l-2 ${
                      selectedId === profile.id
                        ? 'bg-zinc-900 border-zinc-900 text-white'
                        : 'border-transparent hover:bg-zinc-50 text-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-semibold text-sm">{profile.name}</span>
                      {selectedId === profile.id && (
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div className={`text-xs ${selectedId === profile.id ? 'text-zinc-400' : 'text-zinc-500'} line-clamp-1`}>
                      {profile.brandVoice.tone} • {profile.brandVoice.personality.slice(0, 2).join(', ')}
                    </div>
                  </button>
                ))
              ) : (
                <div className="px-4 py-8 text-center text-zinc-400 text-sm italic">
                  No profiles found matching "{search}"
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
