import { useEffect, useState } from "react";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { BarChart3, Activity, Clock, ShieldAlert, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";

export default function Statistics() {
  const { currentUser } = useAuth();
  const [emergencies, setEmergencies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) return;
    
    async function fetchStats() {
      try {
        const q = query(collection(db, "users", currentUser.uid, "emergencies"), orderBy("timestamp", "desc"));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setEmergencies(data);
      } catch (err) {
        console.error("Failed to fetch stats", err);
      }
      setLoading(false);
    }
    fetchStats();
  }, [currentUser]);

  return (
    <div className="h-full flex flex-col w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white tracking-tight">Incident Statistics</h2>
        <p className="text-gray-400 mt-2">Historical data of detected anomalies</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay: 0.1, duration: 0.5}} className="glass-panel p-6 flex items-center hover:bg-white/5 transition-colors group">
          <div className="bg-primary/20 p-4 rounded-xl mr-5 border border-primary/20 group-hover:bg-primary/30 transition-colors">
            <Activity className="w-8 h-8 text-primary" />
          </div>
          <div>
            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">Total Events</p>
            <p className="text-4xl font-bold text-white tracking-tight">{emergencies.length}</p>
          </div>
        </motion.div>
        
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay: 0.2, duration: 0.5}} className="glass-panel p-6 flex items-center hover:bg-white/5 transition-colors group">
          <div className="bg-danger/20 p-4 rounded-xl mr-5 border border-danger/20 group-hover:bg-danger/30 transition-colors">
            <ShieldAlert className="w-8 h-8 text-danger" />
          </div>
          <div>
            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">High Severity</p>
            <p className="text-4xl font-bold text-white tracking-tight">{emergencies.filter(e => e.status === 'active').length}</p>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay: 0.3, duration: 0.5}} className="glass-panel p-6 flex items-center hover:bg-white/5 transition-colors group">
          <div className="bg-emerald-500/20 p-4 rounded-xl mr-5 border border-emerald-500/20 group-hover:bg-emerald-500/30 transition-colors">
            <Clock className="w-8 h-8 text-emerald-400" />
          </div>
          <div>
            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">Last Incident</p>
            <p className="text-xl font-bold text-white truncate max-w-[150px]">
              {emergencies[0]?.timestamp ? new Date(emergencies[0].timestamp.toDate()).toLocaleDateString() : 'None'}
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay: 0.4, duration: 0.5}} className="flex-1 glass-panel overflow-hidden flex flex-col">
        <div className="p-6 border-b border-white/5 bg-surface/50">
          <h3 className="text-lg font-semibold text-white flex items-center tracking-wide">
            <BarChart3 className="w-5 h-5 mr-3 text-primary" />
            Recent Security Log
          </h3>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {loading ? (
            <div className="flex justify-center items-center h-full">
              <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
            </div>
          ) : emergencies.length === 0 ? (
            <div className="flex flex-col justify-center items-center h-full text-gray-500">
              <ShieldCheck className="w-12 h-12 mb-4 opacity-50 text-emerald-500" />
              <p className="text-lg">No historical data available.</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-gray-400 text-xs uppercase tracking-wider border-b border-white/5 bg-surface/30">
                  <th className="p-5 font-medium">Date & Time</th>
                  <th className="p-5 font-medium">Reason</th>
                  <th className="p-5 font-medium text-center">Status</th>
                  <th className="p-5 font-medium text-right">Event ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {emergencies.map((em, idx) => (
                  <motion.tr 
                    initial={{opacity: 0, x: -10}} 
                    animate={{opacity: 1, x: 0}} 
                    transition={{delay: 0.5 + (idx * 0.05)}}
                    key={em.id} 
                    className="hover:bg-white/5 transition-colors group cursor-default"
                  >
                    <td className="p-5 text-gray-300 font-medium tracking-wide">
                      {em.timestamp ? new Date(em.timestamp.toDate()).toLocaleString() : 'Processing...'}
                    </td>
                    <td className="p-5 text-gray-300 max-w-md truncate">
                      {em.reason}
                    </td>
                    <td className="p-5 text-center">
                      <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${
                        em.status === 'active' 
                          ? 'bg-danger/10 text-danger border border-danger/20' 
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {em.status}
                      </span>
                    </td>
                    <td className="p-5 text-gray-500 text-sm text-right font-mono group-hover:text-primary transition-colors">
                      {em.id.slice(0, 12)}...
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </motion.div>
    </div>
  );
}
