"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { HardDrive } from "lucide-react";
import { motion } from "framer-motion";

export function StorageStatus() {
  const usedStorage = 8.5;
  const totalStorage = 15;
  const percentage = (usedStorage / totalStorage) * 100;

  return (
    <Card className="h-full backdrop-blur-xl bg-card/60">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <HardDrive className="h-5 w-5 text-primary" />
          Storage
        </CardTitle>
        <CardDescription>
          {usedStorage} GB of {totalStorage} GB used
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-4">
        <Progress value={percentage} aria-label={`${percentage.toFixed(0)}% used`} />
      </CardContent>
      <CardFooter>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full">
          <Button variant="secondary" size="sm" className="w-full">
            Upgrade Plan
          </Button>
        </motion.div>
      </CardFooter>
    </Card>
  );
}
