"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Star,
  Clock,
  Trash2,
  Settings,
  HardDrive,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AeroCloudLogo } from "@/components/icons";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/favorites", label: "Favorites", icon: Star },
  { href: "/recents", label: "Recents", icon: Clock },
  { href: "/trash", label: "Trash", icon: Trash2 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 flex-col border-r bg-background/50 p-4 md:flex">
      <div className="flex items-center gap-2 px-2 py-4">
        <AeroCloudLogo className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold tracking-tighter">AeroCloud</h1>
      </div>
      <nav className="flex-1 space-y-2 py-4">
        {navItems.map((item) => (
          <Button
            key={item.label}
            asChild
            variant={pathname === item.href ? "secondary" : "ghost"}
            className="w-full justify-start gap-3"
          >
            <Link href={item.href}>
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          </Button>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-4">
        <div className="flex flex-col gap-2 rounded-lg border bg-card/60 p-4 text-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HardDrive className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Storage</span>
            </div>
            <span className="font-mono text-xs">8.5 / 15 GB</span>
          </div>
          <Progress value={(8.5 / 15) * 100} className="h-2" />
          <Button size="sm" variant="outline" className="mt-2">
            Upgrade Storage
          </Button>
        </div>
        <Button asChild variant="ghost" className="w-full justify-start gap-3">
          <Link href="/settings">
            <Settings className="h-5 w-5" />
            Settings
          </Link>
        </Button>
      </div>
    </aside>
  );
}
