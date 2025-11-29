"use client";

import { Search, Upload, LogOut } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from 'next/image';
import { useAuth, useUser } from "@/firebase";

export function DashboardHeader() {
  const auth = useAuth();
  const { user } = useUser();

  const handleLogout = () => {
    auth.signOut();
  };

  const getInitials = (name?: string | null) => {
    if (!name) return 'AC';
    const names = name.split(' ');
    if (names.length > 1) {
      return names[0][0] + names[1][0];
    }
    return names[0].substring(0, 2);
  };


  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/60 px-4 backdrop-blur-xl md:px-6">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search files and folders..."
          className="w-full rounded-lg bg-input pl-9 md:w-[300px]"
        />
      </div>
      <Button className="gap-2 active:scale-95 transition-transform">
        <Upload className="h-4 w-4" />
        <span className="hidden sm:inline">Upload</span>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-10 w-10 rounded-full active:scale-95 transition-transform">
            <Avatar className="h-10 w-10">
              {user?.photoURL ? (
                <AvatarImage asChild src={user.photoURL}>
                  <Image src={user.photoURL} alt="User Avatar" width={40} height={40} data-ai-hint="person portrait" />
                </AvatarImage>
              ) : (
                <AvatarImage asChild src="https://picsum.photos/seed/4/40/40">
                  <Image src="https://picsum.photos/seed/4/40/40" alt="User Avatar" width={40} height={40} data-ai-hint="person portrait" />
                </AvatarImage>
              )}
              <AvatarFallback>{getInitials(user?.displayName)}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>{user?.isAnonymous ? 'Anonymous User' : user?.email || 'My Account'}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
