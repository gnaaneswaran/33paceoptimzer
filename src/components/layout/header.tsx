"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Menu, Zap } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "#race-schedule", label: "Race Schedule" },
  { href: "#events", label: "Events" },
  { href: "#insights", label: "Insights" },
  { href: "#community", label: "Community" },
];

export default function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Zap className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-foreground">
            Pace Optimizer
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <Button variant="outline" size="sm">
            View Demo
          </Button>
          <Button size="sm" className="font-semibold">Start Simulation</Button>
        </div>
        <div className="md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full bg-background">
              <div className="flex flex-col items-center justify-center h-full">
                <Link href="/" className="flex items-center gap-2 mb-12" onClick={() => setIsSheetOpen(false)}>
                  <Zap className="h-8 w-8 text-primary" />
                  <span className="text-2xl font-bold text-foreground">
                    Pace Optimizer
                  </span>
                </Link>
                <nav className="flex flex-col items-center gap-8 text-center">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-2xl font-medium text-foreground transition-colors hover:text-primary"
                       onClick={() => setIsSheetOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
                <div className="mt-12 flex flex-col gap-4 w-4/5">
                    <Button variant="outline" size="lg" className="font-semibold" onClick={() => setIsSheetOpen(false)}>View Demo</Button>
                    <Button size="lg" className="font-semibold" onClick={() => setIsSheetOpen(false)}>Start Simulation</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
