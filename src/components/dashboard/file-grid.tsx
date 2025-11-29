"use client";

import { motion } from "framer-motion";
import { FileCard } from "./file-card";
import type { File as FileType } from "@/lib/data-types";
import { Frown } from "lucide-react";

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

type FileGridProps = {
  files: FileType[] | null;
  isLoading: boolean;
  emptyStateMessage?: string;
};

export function FileGrid({
  files,
  isLoading,
  emptyStateMessage = "No files here",
}: FileGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-48 rounded-lg bg-card/60 animate-pulse" />
        ))}
      </div>
    );
  }

  if (!files || files.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-card/30 py-24 text-center">
        <Frown className="h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-semibold text-foreground">
          {emptyStateMessage}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          There are no files to display in this view.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
    >
      {files.map((file) => (
        <FileCard key={file.id} file={file} variants={itemVariants} />
      ))}
    </motion.div>
  );
}
