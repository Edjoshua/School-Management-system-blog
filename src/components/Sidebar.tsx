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
  Lock,
} from "lucide-react";
import { NavLink } from "./NavLink";
import { Button } from "./ui/button";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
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
    <>
      {isOpen && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="fixed inset-0 z-40 h-full w-full cursor-default rounded-none bg-foreground/30 p-0 hover:bg-foreground/30 md:hidden"
        >
          <span className="sr-only">Close navigation</span>
        </Button>
      )}
      <aside
        id="school-navigation"
        className={`fixed left-0 top-0 z-50 h-screen w-72 max-w-[88vw] overflow-y-auto border-r border-sidebar-border bg-sidebar transition-transform duration-200 md:z-30 md:w-64 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
      <div className="p-5 sm:p-6">
        <h1 className="text-2xl font-bold text-primary">DASHBOARD</h1>
      </div>

      <nav aria-label="Primary navigation" className="px-3 pb-6 sm:px-4">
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
                onClick={onClose}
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
                onClick={onClose}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
      </aside>
    </>
  );
};

export default Sidebar;
