
"use client";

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
  Settings,
  CircleUser,
  LogOut,
  GaugeCircle,
  FileBarChart,
  Users,
  Info
} from "lucide-react";
import { Separator } from "../ui/separator";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { id: "performance-centre", label: "Performance Centre", href: "/performance-centre", icon: <GaugeCircle />, description: "Full-screen racing dashboard with live telemetry, pit strategy, and decision divergence." },
  { id: "reports", label: "Reports", href: "/reports", icon: <FileBarChart />, description: "Post-race analytics including race summary, stint breakdowns, pitstop audits, and tyre degradation." },
  { id: "driver-analysis", label: "Driver Analysis", href: "/driver-analysis", icon: <Users />, description: "Driver performance scoring: pace, consistency, aggression index, tyre/energy management, and mistake detection." },
  { id: "system-info", label: "System Info", href: "/system-info", icon: <Info />, description: "Live diagnostics of simulation engine, telemetry stream health, ΔD model status, and Firebase usage." },
];

export default function PerformanceSidebarItems() {
  const pathname = usePathname();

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
           <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={{children: "Simulate Race"}}>
                    <Link href="/simulation">
                        <LayoutGrid />
                        <span>Simulate Race</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
          {menuItems.map((item) =>(
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={{ children: item.description }}
                >
                  <Link href={item.href}>
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          )}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Separator className="mb-2" />
         <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip={{children: "Settings"}}>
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
