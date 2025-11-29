"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FolderPlus, FilePlus, Upload } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { NewFolderDialog } from "./new-folder-dialog";

export function QuickAccess() {
  const [isNewFolderOpen, setNewFolderOpen] = useState(false);

  const buttonVariants = {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
  };

  return (
    <>
      <Card className="h-full backdrop-blur-xl bg-card/60">
        <CardHeader>
          <CardTitle>Quick Access</CardTitle>
          <CardDescription>Fast actions for your workflow</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <motion.div
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <Button
              variant="outline"
              className="w-full justify-start gap-3"
              onClick={() => setNewFolderOpen(true)}
            >
              <FolderPlus className="h-5 w-5 text-primary" />
              <span>New Folder</span>
            </Button>
          </motion.div>
          <motion.div
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <Button
              variant="outline"
              className="w-full justify-start gap-3"
              disabled
            >
              <FilePlus className="h-5 w-5 text-green-400" />
              <span>New Document</span>
            </Button>
          </motion.div>
          <motion.div
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <Button
              variant="secondary"
              className="w-full justify-start gap-3"
              onClick={() => document.getElementById('file-input')?.click()}
            >
              <Upload className="h-5 w-5" />
              <span>Upload File</span>
            </Button>
          </motion.div>
        </CardContent>
      </Card>
      <NewFolderDialog
        isOpen={isNewFolderOpen}
        onClose={() => setNewFolderOpen(false)}
      />
    </>
  );
}
