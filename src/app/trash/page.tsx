'use client';

import DashboardPage from '@/components/dashboard/dashboard-page';
import { FileGrid } from '@/components/dashboard/file-grid';
import { useUser } from '@/firebase';

// This is a placeholder for trash functionality.
// A full implementation would involve moving files to a 'deleted' state
// instead of permanently deleting them, and then clearing them after a delay.

export default function TrashPage() {
  const { user } = useUser();

  return (
    <main>
      <DashboardPage title="Trash">
        <FileGrid
          files={[]} // Trash is currently empty by design
          isLoading={false}
          emptyStateMessage="Your trash is empty"
        />
      </DashboardPage>
    </main>
  );
}
