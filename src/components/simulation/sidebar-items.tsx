
"use client";

import { useSimulation } from "@/context/simulation-context";
import {
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarTrigger,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  LayoutGrid,
  Car,
  Users,
  Trophy,
  FileText,
  Settings,
  CircleUser,
  LogOut,
  Bolt,
  LayoutDashboard,
} from "lucide-react";
import { Separator } from "../ui/separator";
import Link from "next/link";

const menuItems = [
  { id: "simulate", label: "Simulate Race", icon: <LayoutGrid /> },
  { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard />, href: "/dashboard" },
  { id: "drivers", label: "Drivers Info", icon: <Users /> },
  { id: "constructors", label: "Constructors Info", icon: <Car /> },
  { id: "leaderboard", label: "F1 2025 Leaderboard", icon: <Trophy />, series: "F1" },
  { id: "leaderboard", label: "FE 2025 Leaderboard", icon: <Bolt />, series: "FE" },
  { id: "exports", label: "Exports", icon: <FileText /> },
];

export default function SidebarItems() {
  const { selectedSeries, currentView, setCurrentView } = useSimulation();

  const handleNavigation = (view: string) => {
    setCurrentView(view);
  };
  
  return (
    <>
      <SidebarHeader>
        <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground px-2 group-data-[collapsible=icon]:hidden">Pace Optimizer</h2>
            <SidebarTrigger />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) =>
            (!item.series || item.series === selectedSeries) && (
              <SidebarMenuItem key={`${item.id}-${item.series || 'common'}`}>
                 {item.href ? (
                  <Link href={item.href} passHref legacyBehavior>
                    <SidebarMenuButton
                      asChild
                      isActive={currentView === item.id}
                      tooltip={{ children: item.label }}
                    >
                      <a>
                        {item.icon}
                        <span>{item.label}</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                ) : (
                <SidebarMenuButton
                  onClick={() => handleNavigation(item.id)}
                  isActive={currentView === item.id}
                  tooltip={{ children: item.label }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </SidebarMenuButton>
                )}
              </SidebarMenuItem>
            )
          )}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Separator className="mb-2" />
         <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip={{children: "Settings"}} onClick={() => setCurrentView('settings')} isActive={currentView === 'settings'}>
                    <Settings />
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton tooltip={{children: "Profile"}}>
                    <CircleUser />
                    <span>Your Profile</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip={{children: "Log Out"}} className="text-muted-foreground hover:text-destructive">
                    <LogOut />
                    <span>Log Out</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
