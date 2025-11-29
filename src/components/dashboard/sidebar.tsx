"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Star,
  Clock,
  Trash2,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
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
