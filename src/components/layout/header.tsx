
"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Menu, Zap } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from 'next/navigation';
import { cn } from "@/lib/utils";
import { useSimulation } from "@/context/simulation-context";

const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#why-us", label: "Why Us" },
];

export default function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { setSimulationState } = useSimulation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const isHomePage = pathname === '/';

  const handleSimulationsClick = () => {
    if (pathname === '/simulation') {
      setSimulationState('selection');
    }
  };

  return (
    <header 
      className={cn(
        `fixed top-0 left-0 right-0 z-50 transition-colors duration-300`,
        isScrolled || !isHomePage ? 'bg-background/80 backdrop-blur-sm border-b border-border/50' : 'bg-transparent',
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Zap className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-foreground tracking-tight">
            Pace Optimizer
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {isHomePage && navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
           <Link href="/simulation" onClick={handleSimulationsClick} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Simulations
            </Link>
            <Link href="/dashboard" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Dashboard
            </Link>
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <Button variant="outline" size="sm" asChild className="font-semibold border-primary text-foreground bg-transparent hover:bg-primary/10 hover:text-foreground">
            <Link href="/simulation">View Demo</Link>
          </Button>
          <Button asChild size="sm" className="font-semibold haas-glow haas-glow-hover">
            <Link href="/simulation" onClick={handleSimulationsClick}>Start Simulation</Link>
          </Button>
        </div>
        <div className="md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full bg-background/95 backdrop-blur-lg">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <SheetDescription className="sr-only">
                    Main navigation links for Pace Optimizer.
                </SheetDescription>
              <div className="flex flex-col items-center justify-center h-full">
                <Link href="/" className="flex items-center gap-2 mb-16" onClick={() => setIsSheetOpen(false)}>
                  <Zap className="h-8 w-8 text-primary" />
                  <span className="text-2xl font-bold text-foreground">
                    Pace Optimizer
                  </span>
                </Link>
                <nav className="flex flex-col items-center gap-8 text-center">
                  {isHomePage && navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-2xl font-medium text-foreground transition-colors hover:text-primary"
                       onClick={() => setIsSheetOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                   <Link href="/simulation" className="text-2xl font-medium text-foreground transition-colors hover:text-primary" onClick={() => { setIsSheetOpen(false); handleSimulationsClick(); }}>
                      Simulations
                    </Link>
                    <Link href="/dashboard" className="text-2xl font-medium text-foreground transition-colors hover:text-primary" onClick={() => setIsSheetOpen(false)}>
                      Dashboard
                    </Link>
                </nav>
                <div className="mt-16 flex flex-col gap-4 w-4/5">
                    <Button asChild variant="outline" size="lg" className="font-semibold border-primary text-foreground bg-transparent hover:bg-primary/10 hover:text-foreground" onClick={() => setIsSheetOpen(false)}>
                      <Link href="/simulation">View Demo</Link>
                    </Button>
                    <Button asChild size="lg" className="font-semibold haas-glow" onClick={() => { setIsSheetOpen(false); handleSimulationsClick(); }}>
                      <Link href="/simulation">Start Simulation</Link>
                    </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
