import { useAuth } from "../contexts/AuthContext";
import { User, Mail, ShieldCheck, Key, LogOut, Copy, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Profile() {
  const { currentUser, logout } = useAuth();
  const [copied, setCopied] = useState(false);

  const handleCopyId = () => {
    if (currentUser?.uid) {
      navigator.clipboard.writeText(currentUser.uid);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="h-full flex flex-col w-full max-w-4xl mx-auto pt-4">
      <div className="mb-10 text-center md:text-left">
        <h2 className="text-3xl font-bold text-white tracking-tight">User Profile</h2>
        <p className="text-gray-400 mt-2">Manage your account and preferences</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-panel overflow-hidden relative shadow-2xl"
      >
        {/* Banner */}
        <div className="h-40 bg-gradient-to-r from-primary/30 via-purple-500/30 to-danger/30 relative">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 Mix-blend-overlay"></div>
        </div>
        
        <div className="px-8 pb-10 relative">
          {/* Avatar */}
          <div className="relative -mt-20 mb-8 flex flex-col md:flex-row items-center md:items-end gap-6 justify-center md:justify-start">
            <div className="w-40 h-40 rounded-3xl bg-surface border-[6px] border-[#0B0F19] flex items-center justify-center shadow-xl relative overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-purple-500/30 opacity-50 group-hover:opacity-100 transition-opacity" />
              <User className="w-20 h-20 text-gray-300 relative z-10 group-hover:text-white transition-colors" />
            </div>
            
            <div className="text-center md:text-left pb-4">
              <h3 className="text-3xl font-bold text-white flex items-center justify-center md:justify-start">
                Administrator
              </h3>
              <p className="text-primary flex items-center justify-center md:justify-start mt-2 font-medium tracking-wide">
                <ShieldCheck className="w-5 h-5 mr-2" />
                System Guardian
              </p>
            </div>
          </div>

          <div className="space-y-8 mt-4">
            <div className="bg-surface/50 rounded-2xl p-6 border border-white/5">
              <h4 className="text-sm uppercase tracking-widest text-gray-500 font-semibold mb-6">Account Information</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-panel bg-black/20 p-5 rounded-xl border border-white/5 hover:border-primary/30 transition-colors">
                  <div className="flex items-center text-gray-400 mb-3">
                    <Mail className="w-5 h-5 mr-2 text-primary" />
                    <span className="text-sm font-medium uppercase tracking-wider">Email Address</span>
                  </div>
                  <p className="text-white text-lg font-medium">{currentUser?.email || "No email linked"}</p>
                </div>

                <div className="glass-panel bg-black/20 p-5 rounded-xl border border-white/5 hover:border-purple-500/30 transition-colors">
                  <div className="flex items-center text-gray-400 mb-3 justify-between">
                    <div className="flex items-center">
                      <Key className="w-5 h-5 mr-2 text-purple-500" />
                      <span className="text-sm font-medium uppercase tracking-wider">Device Pairing ID</span>
                    </div>
                    <button 
                      onClick={handleCopyId}
                      className="text-gray-400 hover:text-white transition-colors"
                      title="Copy ID to Clipboard"
                    >
                      {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                    </button>
                  </div>
                  <p className="text-gray-300 font-mono text-sm break-all">{currentUser?.uid || "N/A"}</p>
                  <p className="text-xs text-gray-500 mt-2">Paste this exact ID into your <span className="text-purple-400">device_config.json</span> on the Raspberry Pi.</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-8 border-t border-white/5">
              <button className="px-6 py-3 border border-white/10 rounded-xl text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white transition-all shadow-sm">
                Change Password
              </button>
              <button 
                onClick={() => logout()}
                className="px-6 py-3 border border-danger/30 rounded-xl text-sm font-medium text-danger hover:bg-danger/10 transition-all shadow-sm flex items-center justify-center"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
