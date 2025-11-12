"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Footer() {
  const pathname = usePathname();
  const isSimulationPage = pathname === '/simulation';

  if (isSimulationPage) {
    return null; // Don't render footer on simulation page to allow full height layout
  }

  return (
    <footer className={cn(
        "bg-transparent border-t border-border/10 mt-24",
    )}>
      <div className="container mx-auto px-4 md:px-6 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm font-bold text-foreground">
            Pace Optimizer
          </div>
          <p className="text-center text-xs text-muted-foreground md:text-right">
            © {new Date().getFullYear()} Pace Optimizer — Not affiliated with Formula 1 or any team. <br /> Use of official logos, team names, and fonts requires permission.
          </p>
        </div>
      </div>
    </footer>
  );
}
