/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { UserProfile } from "../types";
import { dbService } from "../supabaseClient";
import { 
  User, 
  Settings, 
  Key, 
  Clock, 
  Globe, 
  MessageSquare, 
  Check, 
  CheckCircle2, 
  AlertCircle, 
  Moon, 
  BellRing,
  Volume2,
  Sparkles
} from "lucide-react";
import { motion } from "motion/react";

interface ProfileAndSettingsProps {
  id?: string;
  user: UserProfile;
  onUpdateUser: (updated: UserProfile) => void;
}

export const ProfileAndSettings: React.FC<ProfileAndSettingsProps> = ({
  id,
  user,
  onUpdateUser,
}) => {
  const [name, setName] = useState(user.name || "");
  const [timezone, setTimezone] = useState(user.timezone || "UTC");
  const [reminderTime, setReminderTime] = useState(user.preferred_reminder_time || "08:00");
  const [commStyle, setCommStyle] = useState<"encouraging" | "direct" | "strict">(user.communication_style || "encouraging");
  const [pushNotification, setPushNotification] = useState(true);
  const [voiceReminder, setVoiceReminder] = useState(true);

  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSuccess("");

    try {
      const updated: UserProfile = {
        ...user,
        name: name.trim() || undefined,
        openrouter_api_key: user.openrouter_api_key || null,
        timezone,
        preferred_reminder_time: reminderTime,
        communication_style: commStyle,
      };

      const finalSaved = await dbService.updateProfile(updated);
      onUpdateUser(finalSaved);
      setSuccess("Your profile metrics & coaching guidelines saved successfully! ✓");
      setTimeout(() => setSuccess(""), 3000);
    } catch {
      // safe fallback
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id={id} className="space-y-6 pb-24 md:pb-6 animate-in fade-in duration-150">
      
      {/* Header section */}
      <div className="p-6 bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-neutral-900 rounded-xl">
        <h1 className="text-xl md:text-2xl font-black text-gray-950 dark:text-white tracking-tight flex items-center gap-2">
          <Settings className="w-6 h-6 text-indigo-500" /> Account & Coaching Preferences
        </h1>
        <p className="text-xs text-gray-400 font-mono tracking-wide mt-0.5">
          Modify biometric details, check-in frequencies, and coaching communication styles
        </p>
      </div>

      <form onSubmit={handleSaveSettings} className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* LEFT COLUMN: Core Details Settings */}
        <div className="lg:col-span-8 bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-neutral-900 rounded-xl p-5 md:p-6 space-y-5">
          <h3 className="text-xs font-bold font-mono text-gray-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-gray-100 dark:border-neutral-800 pb-3">
            <User className="w-4 h-4 text-indigo-500" /> Core Bio Coordinates
          </h3>

          {success && (
            <div className="p-3 bg-emerald-50/70 border border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/20 rounded-lg flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-450 font-mono">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold font-mono text-gray-400 uppercase">Preferred Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-gray-900 dark:text-white min-h-[44px]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold font-mono text-gray-400 uppercase">System Timezone</label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full p-2.5 bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-gray-950 dark:text-white min-h-[44px]"
              >
                {["UTC", "America/New_York", "Europe/London", "Asia/Kolkata", "Asia/Singapore", "America/Los_Angeles"].map((tz) => (
                  <option key={tz} value={tz}>{tz}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold font-mono text-gray-400 uppercase">Daily Alarm Trigger Clock</label>
              <input
                type="time"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
                className="w-full p-2.5 bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-gray-900 dark:text-white min-h-[44px]"
              />
            </div>
          </div>

          {/* Coach personality selector */}
          <div className="space-y-2 pt-2">
            <label className="text-[10px] font-bold font-mono text-gray-400 uppercase block mb-1">
              <MessageSquare className="w-3.5 h-3.5 inline mr-1" /> Choose Coach Directive
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: "encouraging", label: "Encouraging Style", desc: "Motivating wins guidance." },
                { id: "direct", label: "Direct Style", desc: "Data focused logic metrics." },
                { id: "strict", label: "Strict Coach", desc: "Calls out patterns immediately." },
              ].map((style) => (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => setCommStyle(style.id as any)}
                  className={`p-3 text-left border rounded-lg cursor-pointer transition-colors ${
                    commStyle === style.id
                      ? "border-indigo-650 bg-indigo-500/5 ring-1 ring-indigo-550 dark:border-indigo-500 dark:bg-indigo-505/10"
                      : "border-gray-200 hover:bg-slate-50 dark:border-neutral-800/80 dark:hover:bg-neutral-850"
                  }`}
                >
                  <p className="text-xs font-bold text-gray-900 dark:text-neutral-200">{style.label}</p>
                  <span className="text-[10px] text-gray-400 dark:text-neutral-400">{style.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-3">
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg cursor-pointer min-h-[40px] flex items-center gap-1.5 h-11"
            >
              {isLoading ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Check className="w-4 h-4 stroke-[3px]" /> Save Bio Coordinates
                </>
              )}
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: dedicated coach status and biometric triggers */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-neutral-900 rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold font-mono text-indigo-650 dark:text-indigo-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-gray-100 dark:border-neutral-800 pb-3">
              <Sparkles className="w-4 h-4 text-indigo-500" /> Coach Engine Status
            </h3>

            <div className="space-y-3.5">
              <div className="p-3.5 bg-indigo-50/50 dark:bg-indigo-500/5 rounded-xl border border-indigo-100 dark:border-indigo-500/10 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping shrink-0" />
                  <span className="text-xs font-extrabold text-indigo-950 dark:text-indigo-300">Gemini Pro/Flash</span>
                </div>
                <p className="text-[11px] text-gray-500 dark:text-neutral-450 leading-relaxed">
                  The backend coach network is online. Insights, planning schedules, and automated reports are delivered via secure server channels.
                </p>
              </div>
            </div>
          </div>

          {/* Biometric reminder switches */}
          <div className="bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-neutral-900 rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold font-mono text-gray-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-gray-100 dark:border-neutral-800 pb-3">
              <BellRing className="w-4 h-4 text-indigo-500" /> Notifications & Voice
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-800 dark:text-neutral-200 block">Push Notifications</span>
                  <span className="text-[10px] text-gray-450">Alert daily task checklists</span>
                </div>
                <input
                  type="checkbox"
                  checked={pushNotification}
                  onChange={(e) => setPushNotification(e.target.checked)}
                  className="w-4.5 h-4.5 rounded-sm text-indigo-600 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-800 dark:text-neutral-200 block">Read Aloud (Voice Synth)</span>
                  <span className="text-[10px] text-gray-450">Vocalize coach feedback reply logs</span>
                </div>
                <input
                  type="checkbox"
                  checked={voiceReminder}
                  onChange={(e) => setVoiceReminder(e.target.checked)}
                  className="w-4.5 h-4.5 rounded-sm text-indigo-600 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

      </form>

    </div>
  );
};
