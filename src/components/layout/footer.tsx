import { Zap } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border/50">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              <span className="text-lg font-bold text-foreground">
                Pace Optimizer
              </span>
            </Link>
          <p className="text-center text-xs text-muted-foreground md:text-right">
            © {new Date().getFullYear()} Pace Optimizer — Not affiliated with Formula 1 or any team. <br /> Use of official logos, team names, and fonts requires permission.
          </p>
        </div>
      </div>
    </footer>
  );
}
