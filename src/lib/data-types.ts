import { Timestamp } from "firebase/firestore";

export type File = {
  id: string;
  userId: string;
  name: string;
  contentType: string;
  size: number;
  uploadDate: Timestamp;
  storagePath: string;
  isStarred: boolean;
  folderId: string;
};

export type Folder = {
  id: string;
  userId: string;
  name:string;
  creationDate: Timestamp;
  parentFolderId?: string;
  isStarred: boolean;
};

export type User = {
  id: string;
  email: string;
  displayName?: string;
  photoURL?: string;
};
