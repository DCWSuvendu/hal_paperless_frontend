import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FolderOpen,
  GitBranch,
  CheckSquare,
  Archive,
  Users,
  FileSearch,
  ClipboardList,
  ChevronRight,
} from "lucide-react";
import { useSelector } from "react-redux";

const NAV_ITEMS = [
  {
    title: "Dashboard",
    to: "/dashboard",
    icon: LayoutDashboard,
    roles: ["all"],
  },
  {
    title: "Purchase Files",
    to: "/purchase-files",
    icon: FolderOpen,
    roles: ["all"],
  },
  {
    title: "Workflow",
    icon: GitBranch,
    roles: ["all"],
    children: [
      { title: "Stage Timeline", to: "/workflow/timeline" },
      { title: "Document Index", to: "/workflow/documents" },
    ],
  },
  {
    title: "Approvals",
    to: "/approvals",
    icon: CheckSquare,
    roles: ["all"],
  },
  {
    title: "Archive & Search",
    icon: Archive,
    roles: ["all"],
    children: [
      { title: "Search Files", to: "/archive/search" },
      { title: "Archive Detail", to: "/archive" },
    ],
  },
  {
    title: "Audit Log",
    to: "/audit",
    icon: ClipboardList,
    roles: ["super_admin", "records_admin"],
  },
  {
    title: "Admin",
    icon: Users,
    roles: ["super_admin", "records_admin"],
    children: [
      { title: "User Management", to: "/admin/users" },
    ],
  },
];

export function AppSidebar({ collapsed }) {
  const { user } = useSelector((state) => state.user);
  const role = user?.role || "";
  const location = useLocation();

  const canSee = (item) =>
    item.roles.includes("all") || item.roles.includes(role);

  return (
    <aside
      className={`flex flex-col h-screen transition-all duration-300 ${
        collapsed ? "w-16" : "w-64"
      }`}
      style={{
        background: "hsl(var(--sidebar-background))",
        color: "hsl(var(--sidebar-foreground))",
        borderRight: "1px solid hsl(var(--sidebar-border))",
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-3 px-4 py-5 border-b"
        style={{ borderColor: "hsl(var(--sidebar-border))" }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0"
          style={{ background: "hsl(var(--sidebar-primary))", color: "hsl(var(--sidebar-primary-foreground))" }}
        >
          HAL
        </div>
        {!collapsed && (
          <div>
            <div className="font-semibold text-sm leading-tight">HAL Paperless</div>
            <div className="text-xs opacity-60">Purchase DBMS</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {NAV_ITEMS.filter(canSee).map((item) => {
          if (item.children) {
            const isActive = item.children.some((c) =>
              location.pathname.startsWith(c.to)
            );
            return (
              <SidebarGroup
                key={item.title}
                item={item}
                isActive={isActive}
                collapsed={collapsed}
                location={location}
              />
            );
          }
          return (
            <SidebarLink
              key={item.title}
              item={item}
              collapsed={collapsed}
            />
          );
        })}
      </nav>

      {/* User badge */}
      {!collapsed && user && (
        <div
          className="px-4 py-3 border-t text-xs"
          style={{ borderColor: "hsl(var(--sidebar-border))" }}
        >
          <div className="font-medium truncate">{user.name}</div>
          <div className="opacity-60 truncate">{user.role?.replace(/_/g, " ")}</div>
        </div>
      )}
    </aside>
  );
}

function SidebarLink({ item, collapsed }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          isActive
            ? "text-white"
            : "opacity-70 hover:opacity-100 hover:bg-white/10"
        }`
      }
      style={({ isActive }) =>
        isActive ? { background: "hsl(var(--sidebar-primary)/0.3)" } : {}
      }
      title={item.title}
    >
      <Icon size={18} className="flex-shrink-0" />
      {!collapsed && <span>{item.title}</span>}
    </NavLink>
  );
}

function SidebarGroup({ item, isActive, collapsed, location }) {
  const Icon = item.icon;
  return (
    <details open={isActive} className="group">
      <summary
        className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors list-none ${
          isActive ? "opacity-100" : "opacity-70 hover:opacity-100 hover:bg-white/10"
        }`}
      >
        <Icon size={18} className="flex-shrink-0" />
        {!collapsed && (
          <>
            <span className="flex-1">{item.title}</span>
            <ChevronRight
              size={14}
              className="transition-transform group-open:rotate-90"
            />
          </>
        )}
      </summary>
      {!collapsed && (
        <div className="ml-7 mt-1 space-y-1">
          {item.children.map((child) => (
            <NavLink
              key={child.to}
              to={child.to}
              className={({ isActive }) =>
                `block px-3 py-1.5 rounded-md text-sm transition-colors ${
                  isActive
                    ? "text-white bg-white/10"
                    : "opacity-60 hover:opacity-90 hover:bg-white/5"
                }`
              }
            >
              {child.title}
            </NavLink>
          ))}
        </div>
      )}
    </details>
  );
}
