import { GraduationCap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-navy py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-emerald" />
            <span className="font-display text-lg font-bold text-primary-foreground">UniReg</span>
          </div>
          <p className="text-sm text-primary-foreground/60">
            Course Registration Management System — Streamlining academic enrollment.
          </p>
          <p className="text-xs text-primary-foreground/40">
            © {new Date().getFullYear()} UniReg. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
