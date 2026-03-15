import { Outlet, Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Home, BarChart2, User, LogOut, ShieldAlert } from "lucide-react";

export default function Layout() {
  const { logout } = useAuth();
  const location = useLocation();

  const navigation = [
    { name: "Dashboard", href: "/", icon: Home },
    { name: "Statistics", href: "/statistics", icon: BarChart2 },
    { name: "Profile", href: "/profile", icon: User },
  ];

  async function handleLogout() {
    try {
      await logout();
    } catch {
      console.error("Failed to log out");
    }
  }

  return (
    <div className="flex h-screen bg-background text-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 glass-panel border-r border-white/5 hidden md:flex flex-col m-4 mr-0 rounded-2xl relative overflow-hidden">
        {/* Glow background decoration inside */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full pointer-events-none" />
        
        <div className="h-20 flex items-center px-8 border-b border-white/5 z-10 bg-surface/80">
          <ShieldAlert className="w-8 h-8 text-danger mr-3" />
          <h1 className="text-xl font-bold tracking-tight text-white">Guardian <span className="text-primary">AI</span></h1>
        </div>

        <nav className="flex-1 py-8 px-4 space-y-2 z-10 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 ${
                  isActive 
                    ? "bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_rgba(59,130,246,0.1)]" 
                    : "text-gray-400 hover:bg-white/5 hover:text-gray-100 border border-transparent"
                }`}
              >
                <Icon className={`mr-3 h-5 w-5 ${isActive ? "text-primary" : "text-gray-400 group-hover:text-gray-300"}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5 z-10 bg-surface/80">
          <button
            onClick={handleLogout}
            className="group flex items-center w-full px-4 py-3 text-sm font-medium text-gray-400 rounded-xl hover:bg-danger/10 hover:text-danger hover:shadow-[0_0_15px_rgba(239,68,68,0.1)] transition-all duration-300 border border-transparent hover:border-danger/20"
          >
            <LogOut className="mr-3 h-5 w-5 group-hover:text-danger" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative p-4 md:pl-8">
        <div className="absolute top-20 left-20 w-[30rem] h-[30rem] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-20 right-20 w-[20rem] h-[20rem] bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto h-full pt-4 pb-12 pr-4 lg:pr-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
