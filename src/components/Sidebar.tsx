import { 
  LayoutGrid, 
  FileText, 
  Users, 
  BookOpen, 
  Layers, 
  FileCheck, 
  Umbrella, 
  ClipboardList, 
  Calendar, 
  Clock,
  BookMarked,
  Settings,
  Lock
} from "lucide-react";
import { NavLink } from "./NavLink";

const Sidebar = () => {
  const menuItems = [
    { icon: LayoutGrid, label: "Dashboard", path: "/" },
    { icon: FileText, label: "Results", path: "/results" },
    { icon: Users, label: "Teachers", path: "/teachers" },
    { icon: BookOpen, label: "Homework", path: "/homework" },
    { icon: Layers, label: "Subjects", path: "/subjects" },
    { icon: FileCheck, label: "Invoices", path: "/invoices" },
    { icon: Umbrella, label: "Holiday", path: "/holiday" },
    { icon: ClipboardList, label: "Exam list", path: "/exam-list" },
    { icon: Calendar, label: "Events", path: "/events" },
    { icon: Clock, label: "Time Table", path: "/time-table" },
    { icon: BookMarked, label: "Blogs", path: "/blogs" },
  ];

  const pageItems = [
    { icon: Settings, label: "Settings", path: "/settings" },
    { icon: Lock, label: "Authentication", path: "/authentication" },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-sidebar-border overflow-y-auto">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-primary">DASHBOARD</h1>
      </div>

      <nav className="px-4">
        <div className="mb-6">
          <p className="px-3 mb-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Main Menu
          </p>
          <div className="space-y-1">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
                activeClassName="bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary"
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>

        <div>
          <p className="px-3 mb-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Pages
          </p>
          <div className="space-y-1">
            {pageItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
                activeClassName="bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary"
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
