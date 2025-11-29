"use client";

import type { FileItem } from "@/lib/data";
import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import {
  Folder,
  FileText,
  Video,
  Music,
  Star,
  MoreVertical,
  ImageIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const fileTypeIcons: Record<FileItem["type"], React.ReactNode> = {
  folder: <Folder className="h-8 w-8 text-primary" />,
  document: <FileText className="h-8 w-8 text-blue-400" />,
  image: <ImageIcon className="h-8 w-8 text-green-400" />,
  video: <Video className="h-8 w-8 text-red-400" />,
  audio: <Music className="h-8 w-8 text-purple-400" />,
};

type FileCardProps = {
  file: FileItem;
  variants: Variants;
};

export function FileCard({ file, variants }: FileCardProps) {
  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -5, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="relative col-span-1 cursor-pointer overflow-hidden rounded-lg border bg-card/60 p-4 shadow-sm transition-all duration-200 ease-in-out hover:shadow-primary/20 hover:shadow-lg"
    >
      <div className="flex flex-col items-center justify-center gap-4 text-center">
        <div className="relative flex h-20 w-20 items-center justify-center">
          {file.type === "image" && file.thumbnailUrl ? (
            <Image
              src={file.thumbnailUrl}
              alt={file.name}
              width={80}
              height={80}
              data-ai-hint="ocean sunset"
              className="rounded-md object-cover"
            />
          ) : (
            fileTypeIcons[file.type]
          )}
        </div>
        <div className="flex w-full flex-col">
          <p className="truncate text-sm font-medium text-foreground">
            {file.name}
          </p>
          <p className="text-xs text-muted-foreground">{file.size}</p>
        </div>
      </div>
      {file.isFavorite && (
        <Badge
          variant="secondary"
          className="absolute left-2 top-2 bg-yellow-500/20 text-yellow-400"
        >
          <Star className="mr-1 h-3 w-3" />
          Fav
        </Badge>
      )}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-2 h-7 w-7"
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>Rename</DropdownMenuItem>
          <DropdownMenuItem>
            {file.isFavorite ? "Unfavorite" : "Add to favorites"}
          </DropdownMenuItem>
          <DropdownMenuItem>Download</DropdownMenuItem>
          <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </motion.div>
  );
}
