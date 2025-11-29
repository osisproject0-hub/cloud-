'use client';

import DashboardPage from '@/components/dashboard/dashboard-page';
import { FileGrid } from '@/components/dashboard/file-grid';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy } from 'firebase/firestore';
import type { File as FileType } from '@/lib/data-types';

export default function FavoritesPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const favoritesQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
      collection(firestore, `users/${user.uid}/files`),
      where('isStarred', '==', true),
      orderBy('uploadDate', 'desc')
    );
  }, [user, firestore]);

  const { data: favoriteFiles, isLoading } = useCollection<FileType>(favoritesQuery);

  return (
    <main>
      <DashboardPage title="Favorites">
        <FileGrid
          files={favoriteFiles}
          isLoading={isLoading}
          emptyStateMessage="No favorite files yet"
        />
      </DashboardPage>
    </main>
  );
}
