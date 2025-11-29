'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useFirestore, useUser } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

type NewFolderDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  parentFolderId?: string;
};

export function NewFolderDialog({
  isOpen,
  onClose,
  parentFolderId = 'root',
}: NewFolderDialogProps) {
  const [folderName, setFolderName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const handleCreateFolder = async () => {
    if (!user || !firestore || !folderName.trim()) {
      toast({
        variant: 'destructive',
        title: 'Invalid folder name',
        description: 'Please enter a valid name for the folder.',
      });
      return;
    }

    setIsLoading(true);

    const foldersCollection = collection(firestore, `users/${user.uid}/folders`);
    
    addDocumentNonBlocking(foldersCollection, {
      userId: user.uid,
      name: folderName.trim(),
      creationDate: serverTimestamp(),
      parentFolderId: parentFolderId,
      isStarred: false,
    });

    toast({
      title: 'Folder created',
      description: `"${folderName.trim()}" has been created.`,
    });

    setIsLoading(false);
    setFolderName('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Folder</DialogTitle>
          <DialogDescription>
            Enter a name for your new folder.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Input
            id="folder-name"
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
            placeholder="e.g., 'Work Documents'"
            disabled={isLoading}
            onKeyDown={(e) => e.key === 'Enter' && handleCreateFolder()}
          />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button onClick={handleCreateFolder} disabled={isLoading || !folderName.trim()}>
            {isLoading ? 'Creating...' : 'Create Folder'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
