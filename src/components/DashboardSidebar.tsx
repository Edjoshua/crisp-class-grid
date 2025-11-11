import {
  LayoutGrid,
  FileText,
  Users,
  BookOpen,
  Book,
  Receipt,
  Umbrella,
  ClipboardList,
  Calendar,
  CalendarClock,
  Newspaper,
  Settings,
  Lock,
  ChevronRight,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const menuItems = [
  { title: "Dashboard", url: "/", icon: LayoutGrid },
  { title: "Results", url: "/results", icon: FileText },
  { title: "Teachers", url: "/teachers", icon: Users },
  { title: "Homework", url: "/homework", icon: BookOpen },
  { title: "Subjects", url: "/subjects", icon: Book },
  { title: "Invoices", url: "/invoices", icon: Receipt },
  { title: "Holiday", url: "/holiday", icon: Umbrella },
  { title: "Exam list", url: "/exam-list", icon: ClipboardList },
  { title: "Event", url: "/event", icon: Calendar },
  { title: "Time Table", url: "/timetable", icon: CalendarClock },
  { title: "Blogs", url: "/blogs", icon: Newspaper },
  { title: "Settings", url: "/settings", icon: Settings },
];

const pageItems = [
  { title: "Authentication", url: "/authentication", icon: Lock },
];

export function DashboardSidebar() {
  const { open } = useSidebar();

  return (
    <Sidebar collapsible="icon" className="border-r border-border">
      <SidebarContent>
        <div className="px-6 py-4">
          <h1 className={`text-xl font-bold text-foreground transition-opacity ${!open && "opacity-0"}`}>
            DASHBOARD
          </h1>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className={open ? "" : "sr-only"}>Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="flex items-center gap-3 px-3 py-2 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded-md transition-colors"
                      activeClassName="bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                    >
                      <item.icon className="h-5 w-5 flex-shrink-0" />
                      <span className={!open ? "sr-only" : ""}>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className={open ? "" : "sr-only"}>Pages</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {pageItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className="flex items-center justify-between gap-3 px-3 py-2 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded-md transition-colors"
                      activeClassName="bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="h-5 w-5 flex-shrink-0" />
                        <span className={!open ? "sr-only" : ""}>{item.title}</span>
                      </div>
                      {open && <ChevronRight className="h-4 w-4" />}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
