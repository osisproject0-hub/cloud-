"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { HardDrive, InfinityIcon } from "lucide-react";

export function StorageStatus() {

  return (
    <Card className="h-full backdrop-blur-xl bg-card/60">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <HardDrive className="h-5 w-5 text-primary" />
          Storage
        </CardTitle>
        <CardDescription>
          Your account has unlimited storage.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-center h-20">
        <InfinityIcon className="h-10 w-10 text-muted-foreground" />
      </CardContent>
    </Card>
  );
}
