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

type UploadFile = {
  file: File;
  progress: number;
};

export function UploadZone() {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);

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

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files).map((file) => ({
        file,
        progress: 0,
      }));
      setFiles((prev) => [...prev, ...newFiles]);
      e.dataTransfer.clearData();
    }
  }, []);

  const removeFile = (fileName: string) => {
    setFiles(files => files.filter(f => f.file.name !== fileName));
  };

  useEffect(() => {
    if (files.some(f => f.progress < 100)) {
      const interval = setInterval(() => {
        setFiles(currentFiles => 
          currentFiles.map(f => {
            if (f.progress < 100) {
              const diff = Math.random() * 10;
              return { ...f, progress: Math.min(f.progress + diff, 100) };
            }
            return f;
          })
        );
      }, 500);
      return () => clearInterval(interval);
    }
  }, [files]);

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
          className={`relative flex min-h-[200px] w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors ${
            isDragging ? "border-primary bg-accent" : ""
          }`}
        >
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
            {files.map((uploadFile, index) => (
              <div
                key={index}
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
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeFile(uploadFile.file.name)}>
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
