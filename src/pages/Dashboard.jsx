import { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot, limit, doc, updateDoc, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { ShieldAlert, ShieldCheck, AlertTriangle, Video, X, Settings } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";

export default function Home() {
  const { currentUser } = useAuth();
  const [activeEmergency, setActiveEmergency] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLiveFeedOpen, setIsLiveFeedOpen] = useState(false);
  const [piIpAddress, setPiIpAddress] = useState("localhost");

  const handleAcknowledge = async () => {
    if (!activeEmergency || !currentUser) return;
    try {
      const docRef = doc(db, "users", currentUser.uid, "emergencies", activeEmergency.id);
      await updateDoc(docRef, { status: "resolved" });
    } catch (err) {
      console.error("Failed to acknowledge emergency:", err);
    }
  };

  const handleTestEmergency = async () => {
    if (!currentUser) return;
    try {
      await addDoc(collection(db, "users", currentUser.uid, "emergencies"), {
        reason: "Test Local Emergency Alert",
        status: "active",
        timestamp: serverTimestamp()
      });
    } catch (err) {
      console.error("Test trigger failed:", err);
    }
  };

  useEffect(() => {
    if (!currentUser) return;
    
    const q = query(collection(db, "users", currentUser.uid, "emergencies"), orderBy("timestamp", "desc"), limit(1));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const latest = snapshot.docs[0].data();
        
        // If the emergency is recent (within 5 minutes) and active
        const now = new Date();
        const emergencyTime = latest.timestamp ? latest.timestamp.toDate() : new Date();
        const differenceInMinutes = (now - emergencyTime) / 1000 / 60;

        if (latest.status === "active" && differenceInMinutes < 5) {
          setActiveEmergency({ id: snapshot.docs[0].id, ...latest });
        } else {
          setActiveEmergency(null);
        }
      } else {
        setActiveEmergency(null);
      }
      setLoading(false);
      setError(null);
    }, (err) => {
      console.error("Firestore Error:", err);
      setError(err.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  return (
    <div className="h-full flex flex-col relative w-full">
      <AnimatePresence>
        {isLiveFeedOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="absolute inset-0 z-40 bg-black/90 backdrop-blur-3xl rounded-3xl p-6 md:p-12 flex flex-col items-center justify-center border border-white/10 overflow-hidden shadow-2xl"
          >
            <button 
              onClick={() => setIsLiveFeedOpen(false)}
              className="absolute top-6 right-6 p-3 bg-white/5 hover:bg-danger/20 rounded-full transition-colors text-gray-400 hover:text-white border border-white/5 hover:border-danger/30"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full max-w-4xl mb-6 gap-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center px-4 py-2 bg-red-500/10 rounded-full border border-red-500/30">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse mr-2 shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
                  <span className="text-red-400 font-bold tracking-widest text-sm uppercase">Live</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Camera Feed</h2>
              </div>
              <div className="flex items-center space-x-3 bg-white/5 p-2 px-4 rounded-xl border border-white/10 lg:w-auto w-full transition-all focus-within:border-primary/50 focus-within:shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                <Settings className="w-5 h-5 text-gray-500" />
                <input 
                  type="text" 
                  value={piIpAddress}
                  onChange={(e) => setPiIpAddress(e.target.value)}
                  className="bg-transparent border-none text-gray-300 text-sm focus:outline-none w-full lg:w-32 tracking-wider"
                  placeholder="Local IP"
                />
              </div>
            </div>

            <div className="w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative flex items-center justify-center">
              <img 
                src={`http://${piIpAddress}:5000/video_feed`}
                alt="Live Camera Feed"
                className="w-full h-full object-contain bg-[#0a0f1c]"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
                onLoad={(e) => {
                  e.target.style.display = 'block';
                  e.target.nextSibling.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 gap-4" style={{ display: 'none' }}>
                <Video className="w-16 h-16 opacity-30 animate-pulse" />
                <p className="text-lg">Waiting for hardware stream from <strong className="text-gray-300">{piIpAddress}:5000</strong>...</p>
                <div className="max-w-md text-center opacity-70 p-4 bg-white/5 rounded-xl border border-white/5 mt-2">
                  <p className="text-sm leading-relaxed">If the stream does not load, ensure `python main.py` is actively running on the Raspberry Pi and that you have entered its local IP Address correctly above.</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeEmergency && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center p-8 bg-black/90 backdrop-blur-3xl rounded-3xl overflow-hidden shadow-[0_0_150px_rgba(239,68,68,0.5)] border border-danger/50 rounded-2xl"
          >
            {/* Pulsing red background animation */}
            <div className="absolute inset-0 bg-danger/20 animate-[pulse_1.5s_ease-in-out_infinite]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-danger/40 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="emergency-pulse bg-danger/20 p-8 rounded-full mb-8 shadow-[0_0_50px_rgba(239,68,68,0.8)] border border-danger/50">
                <AlertTriangle className="w-32 h-32 text-danger animate-pulse" />
              </div>
              
              <h1 className="text-6xl md:text-8xl font-black text-white tracking-widest mb-6 uppercase text-shadow-xl drop-shadow-[0_0_20px_rgba(239,68,68,1)]">
                Emergency
              </h1>
              
              <div className="glass-panel bg-black/60 border-danger/40 px-12 py-10 rounded-3xl max-w-2xl shadow-2xl backdrop-blur-xl">
                <p className="text-2xl md:text-3xl text-danger font-bold mb-6 tracking-wide drop-shadow-md">CRITICAL ALERT DETECTED</p>
                <p className="text-xl md:text-2xl text-gray-200 font-medium">
                  {activeEmergency.reason}
                </p>
                <div className="mt-8 pt-6 border-t border-danger/30 flex justify-between items-center text-danger/80 font-mono text-lg">
                  <span>ID: {activeEmergency.id.slice(0, 8)}</span>
                  <span>{activeEmergency.timestamp ? activeEmergency.timestamp.toDate().toLocaleTimeString() : "Now"}</span>
                </div>
                <button 
                  onClick={handleAcknowledge}
                  className="w-full mt-8 flex items-center justify-center py-4 bg-red-600 text-white font-bold rounded-xl hover:bg-red-500 hover:scale-[1.02] transition-all shadow-[0_0_30px_rgba(239,68,68,0.5)] tracking-widest text-lg"
                >
                  ACKNOWLEDGE & DISMISS
                </button>
              </div>
              
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mb-8 relative z-10">
        <h2 className="text-3xl font-bold text-white tracking-tight">System Status</h2>
        <p className="text-gray-400 mt-2">Real-time monitoring from Guardian AI Core</p>
      </div>

      <div className="flex-1 glass-panel flex flex-col items-center justify-center relative overflow-hidden rounded-2xl border-white/5">
        {loading ? (
          <div className="animate-pulse flex flex-col items-center z-10">
            <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4 shadow-[0_0_20px_rgba(59,130,246,0.3)]" />
            <p className="text-primary font-medium tracking-wide">Connecting to AI Core...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center z-10 text-center max-w-md">
            <AlertTriangle className="w-16 h-16 text-danger mb-4 opacity-80" />
            <p className="text-danger font-bold text-xl mb-2">Connection Error</p>
            <p className="text-gray-400 text-sm">{error}</p>
            <p className="text-gray-500 text-xs mt-4">Check your Firebase Firestore Database Rules.</p>
          </div>
        ) : !activeEmergency ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center z-10"
          >
            <div className="w-48 h-48 bg-emerald-500/5 rounded-full flex items-center justify-center mb-8 relative">
              <div className="absolute inset-0 rounded-full border border-emerald-500/20 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]" />
              <div className="absolute inset-4 rounded-full border border-emerald-500/30 animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite_1s]" />
              <div className="w-32 h-32 bg-emerald-500/10 rounded-full flex items-center justify-center backdrop-blur-2xl border border-emerald-500/30 shadow-[0_0_60px_rgba(16,185,129,0.25)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-transparent" />
                <ShieldCheck className="w-16 h-16 text-emerald-400 relative z-10" />
              </div>
            </div>
            <h3 className="text-4xl font-bold text-emerald-400 mb-4 tracking-tight drop-shadow-md">System Secure</h3>
            <p className="text-gray-400 max-w-lg text-lg leading-relaxed mix-blend-screen">
              All sensors operational. Guardian AI is actively monitoring the environment for anomalies in real-time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <button 
                onClick={() => setIsLiveFeedOpen(true)}
                className="mt-8 px-8 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] flex items-center tracking-wider"
              >
                <Video className="w-5 h-5 mr-3" />
                VIEW LIVE STREAM
              </button>
              
              <button 
                onClick={handleTestEmergency}
                className="sm:mt-8 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-danger/20 hover:text-danger hover:border-danger/30 transition-all text-sm font-medium text-gray-400 tracking-wider shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(239,68,68,0.2)]"
              >
                TRIGGER TEST ALERT
              </button>
            </div>
          </motion.div>
        ) : null}

        {/* Decorative Tech Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)] pointer-events-none" />
      </div>
    </div>
  );
}
