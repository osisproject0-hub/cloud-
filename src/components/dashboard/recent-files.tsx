"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { files } from "@/lib/data";
import { FileCard } from "./file-card";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export function RecentFiles() {
  const recentFiles = files.slice(0, 8); // Show up to 8 files

  return (
    <Card className="h-full backdrop-blur-xl bg-card/60">
      <CardHeader>
        <CardTitle>Recent Files</CardTitle>
        <CardDescription>Your most recently accessed files.</CardDescription>
      </CardHeader>
      <CardContent>
        {recentFiles.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
          >
            {recentFiles.map((file) => (
              <FileCard key={file.id} file={file} variants={itemVariants} />
            ))}
          </motion.div>
        ) : (
          <div className="flex h-40 items-center justify-center text-muted-foreground">
            No recent files
          </div>
        )}
      </CardContent>
    </Card>
  );
}
