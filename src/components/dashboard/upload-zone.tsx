"use client";

import React, { useState, useCallback, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UploadCloud, X, File as FileIcon } from "lucide-react";
import { CircularProgress } from "./circular-progress";
import { Button } from "../ui/button";
import { useAuth, useFirestore, useUser } from "@/firebase";
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

type UploadFile = {
  file: File;
  progress: number;
  id: string;
};

export function UploadZone() {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const { user } = useUser();
  const firestore = useFirestore();
  const auth = useAuth();
  const storage = getStorage();

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  
  const uploadFile = useCallback((file: File) => {
    if (!user) return;
  
    const fileId = `${Date.now()}-${file.name}`;
    const newFile: UploadFile = { file, progress: 0, id: fileId };
    setFiles((prev) => [...prev, newFile]);
  
    const storageRef = ref(storage, `users/${user.uid}/files/${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);
  
    uploadTask.on('state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setFiles((prev) =>
          prev.map((f) => (f.id === fileId ? { ...f, progress } : f))
        );
      },
      (error) => {
        console.error("Upload failed:", error);
        setFiles(prev => prev.filter(f => f.id !== fileId));
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          if (!firestore) return;
          const filesCollection = collection(firestore, `users/${user.uid}/files`);
          addDoc(filesCollection, {
            userId: user.uid,
            name: file.name,
            contentType: file.type,
            size: file.size,
            uploadDate: serverTimestamp(),
            storagePath: downloadURL,
            isStarred: false,
            folderId: 'root' // Default to root for now
          }).then(() => {
            // Remove from upload list immediately after Firestore doc is created.
            setFiles(prev => prev.filter(f => f.id !== fileId));
          });
        });
      }
    );
  }, [user, storage, firestore]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      Array.from(e.dataTransfer.files).forEach(file => uploadFile(file));
      e.dataTransfer.clearData();
    }
  }, [uploadFile]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      Array.from(e.target.files).forEach(file => uploadFile(file));
    }
  };


  const removeFile = (fileId: string) => {
    setFiles(files => files.filter(f => f.id !== fileId));
  };

  return (
    <Card className="backdrop-blur-xl bg-card/60">
      <CardHeader>
        <CardTitle>Smart Upload</CardTitle>
        <CardDescription>
          Drag and drop files here or click to select.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-input')?.click()}
          className={`relative flex min-h-[200px] w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors ${
            isDragging ? "border-primary bg-accent" : ""
          }`}
        >
          <input type="file" id="file-input" multiple className="hidden" onChange={handleFileInput} />
          <div className="text-center">
            <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">
              <span className="font-semibold text-primary">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-muted-foreground">
              Any file type, up to 1GB
            </p>
          </div>
        </div>

        {files.length > 0 && (
          <div className="mt-4 space-y-2">
            <h3 className="text-sm font-medium">Uploading Files</h3>
            {files.map((uploadFile) => (
              <div
                key={uploadFile.id}
                className="flex items-center justify-between rounded-lg border bg-secondary/30 p-2"
              >
                <div className="flex items-center gap-3">
                  <FileIcon className="h-5 w-5 text-muted-foreground" />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium truncate max-w-xs">{uploadFile.file.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {(uploadFile.file.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                    <CircularProgress progress={uploadFile.progress} />
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeFile(uploadFile.id)}>
                        <X className="h-4 w-4" />
                    </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
