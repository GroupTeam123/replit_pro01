import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, GraduationCap, Microscope, Building2, 
  Wallet, FileText, Settings, LogOut, University 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth, UserRole } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Academic", href: "/academic", icon: GraduationCap },
  { label: "Research", href: "/research", icon: Microscope },
  { label: "Infrastructure", href: "/infrastructure", icon: Building2 },
  { label: "Financials", href: "/financials", icon: Wallet },
  { label: "Reports", href: "/reports", icon: FileText },
];

export function Sidebar() {
  const [location] = useLocation();
  const { role, setRole } = useAuth();

  const handleRoleChange = () => {
    const roles: UserRole[] = ["super_admin", "dept_head", "viewer"];
    const nextIndex = (roles.indexOf(role) + 1) % roles.length;
    setRole(roles[nextIndex]);
  };

  return (
    <div className="w-64 h-screen bg-primary text-primary-foreground flex flex-col fixed left-0 top-0 border-r border-primary/20 shadow-2xl z-50">
      <div className="p-6 flex items-center gap-3 border-b border-white/10">
        <div className="p-2 bg-white/10 rounded-lg">
          <University className="w-8 h-8 text-secondary" />
        </div>
        <div>
          <h1 className="font-display font-bold text-lg leading-tight">Univ. Portal</h1>
          <p className="text-xs text-white/60 font-medium">Annual Reports</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer group",
                  isActive 
                    ? "bg-white text-primary shadow-lg translate-x-1" 
                    : "hover:bg-white/10 hover:translate-x-1"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-accent" : "text-white/70 group-hover:text-white")} />
                <span className="font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 bg-black/20">
        <div className="mb-4 px-4">
          <p className="text-xs uppercase tracking-wider text-white/40 mb-2 font-bold">Current Role</p>
          <div className="flex items-center justify-between bg-white/5 p-2 rounded-lg border border-white/10">
            <span className="text-sm font-medium capitalize">{role.replace('_', ' ')}</span>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6 text-white/60 hover:text-white hover:bg-white/20"
              onClick={handleRoleChange}
              title="Switch Role (Demo)"
            >
              <Settings className="w-3 h-3" />
            </Button>
          </div>
        </div>
        <Button variant="ghost" className="w-full justify-start text-white/60 hover:text-white hover:bg-white/10 gap-2">
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </Button>
      </div>
    </div>
  );
}
