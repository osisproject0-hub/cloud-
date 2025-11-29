'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useFirestore, useUser } from '@/firebase';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import type { File as FileType } from '@/lib/data-types';
import { doc } from 'firebase/firestore';
import { getStorage, ref, deleteObject } from 'firebase/storage';

type DeleteConfirmationDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  file: FileType;
};

export function DeleteConfirmationDialog({
  isOpen,
  onClose,
  file,
}: DeleteConfirmationDialogProps) {
  const { user } = useUser();
  const firestore = useFirestore();
  const storage = getStorage();

  const handleDelete = () => {
    if (!user || !firestore) return;

    // Delete Firestore document
    const fileDocRef = doc(firestore, `users/${user.uid}/files`, file.id);
    deleteDocumentNonBlocking(fileDocRef);

    // Delete file from Firebase Storage
    const fileStorageRef = ref(storage, file.storagePath);
    deleteObject(fileStorageRef).catch((error) => {
      // We can choose to ignore "object not found" errors, as the main goal is deletion.
      if (error.code !== 'storage/object-not-found') {
        console.error("Error deleting file from storage:", error);
      }
    });

    onClose();
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the file
            <span className="font-semibold text-foreground"> {file.name} </span>
            and remove its data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
