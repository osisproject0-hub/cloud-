'use client';

import DashboardPage from '@/components/dashboard/dashboard-page';
import { FileGrid } from '@/components/dashboard/file-grid';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import type { File as FileType } from '@/lib/data-types';

export default function RecentsPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const recentsQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
      collection(firestore, `users/${user.uid}/files`),
      orderBy('uploadDate', 'desc'),
      limit(50)
    );
  }, [user, firestore]);

  const { data: recentFiles, isLoading } = useCollection<FileType>(recentsQuery);

  return (
    <main>
      <DashboardPage title="Recents">
        <FileGrid
          files={recentFiles}
          isLoading={isLoading}
          emptyStateMessage="No recent files"
        />
      </DashboardPage>
    </main>
  );
}
