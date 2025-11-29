"use client";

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
  Trash2,
  Download,
  Edit,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { File as FileType } from "@/lib/data-types";
import { formatDistanceToNow } from 'date-fns';
import { useFirestore, useUser } from "@/firebase";
import { doc } from "firebase/firestore";
import { updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useState } from "react";
import { DeleteConfirmationDialog } from "./delete-confirmation-dialog";

const fileTypeIcons: Record<FileType['contentType'], React.ReactNode> = {
  'image/jpeg': <ImageIcon className="h-8 w-8 text-green-400" />,
  'image/png': <ImageIcon className="h-8 w-8 text-green-400" />,
  'video/mp4': <Video className="h-8 w-8 text-red-400" />,
  'audio/mpeg': <Music className="h-8 w-8 text-purple-400" />,
  'application/pdf': <FileText className="h-8 w-8 text-blue-400" />,
  'text/plain': <FileText className="h-8 w-8 text-blue-400" />,
  folder: <Folder className="h-8 w-8 text-primary" />,
};

type FileCardProps = {
  file: FileType;
  variants: Variants;
};

function getFileTypeIcon(contentType: string) {
  if (contentType.startsWith('image/')) {
    return <ImageIcon className="h-8 w-8 text-green-400" />;
  }
  if (contentType.startsWith('video/')) {
    return <Video className="h-8 w-8 text-red-400" />;
  }
  if (contentType.startsWith('audio/')) {
    return <Music className="h-8 w-8 text-purple-400" />;
  }
  if (contentType === 'application/pdf' || contentType.startsWith('text/')) {
    return <FileText className="h-8 w-8 text-blue-400" />;
  }
  if(contentType === 'folder') {
    return <Folder className="h-8 w-8 text-primary" />;
  }
  return <FileText className="h-8 w-8 text-gray-400" />;
}

export function FileCard({ file, variants }: FileCardProps) {
  const { user } = useUser();
  const firestore = useFirestore();
  const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  const getUploadDate = (uploadDate: any) => {
    if (!uploadDate) return '';
    const date = uploadDate.toDate ? uploadDate.toDate() : new Date(uploadDate);
    return formatDistanceToNow(date, { addSuffix: true });
  }

  const handleToggleFavorite = () => {
    if (!user || !firestore) return;
    const fileRef = doc(firestore, `users/${user.uid}/files`, file.id);
    updateDocumentNonBlocking(fileRef, { isStarred: !file.isStarred });
  };

  const handleDownload = () => {
    // This is a simplified download. For protected files, you'd need a secure URL.
    window.open(file.storagePath, '_blank');
  };

  return (
    <>
      <motion.div
        variants={variants}
        whileHover={{ y: -5, scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="relative col-span-1 cursor-pointer overflow-hidden rounded-lg border bg-card/60 p-4 shadow-sm transition-all duration-200 ease-in-out hover:shadow-primary/20 hover:shadow-lg"
      >
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <div className="relative flex h-20 w-20 items-center justify-center">
            {file.contentType.startsWith('image/') && file.storagePath ? (
              <Image
                src={file.storagePath}
                alt={file.name}
                width={80}
                height={80}
                data-ai-hint="ocean sunset"
                className="rounded-md object-cover"
              />
            ) : (
              getFileTypeIcon(file.contentType)
            )}
          </div>
          <div className="flex w-full flex-col">
            <p className="truncate text-sm font-medium text-foreground">
              {file.name}
            </p>
            <p className="text-xs text-muted-foreground">{file.size ? formatBytes(file.size) : ''}</p>
          </div>
        </div>
        {file.isStarred && (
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
              onClick={(e) => e.stopPropagation()}
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
            <DropdownMenuItem disabled>
              <Edit className="mr-2" /> Rename
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleToggleFavorite}>
              <Star className="mr-2" />
              {file.isStarred ? "Unfavorite" : "Add to favorites"}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleDownload}>
              <Download className="mr-2" /> Download
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-destructive"
              onClick={() => setDeleteDialogOpen(true)}
            >
              <Trash2 className="mr-2" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </motion.div>
      <DeleteConfirmationDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        file={file}
      />
    </>
  );
}
