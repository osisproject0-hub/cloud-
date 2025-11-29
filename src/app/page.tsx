'use client';

import { useUser } from '@/firebase';
import DashboardPage from '@/components/dashboard/dashboard-page';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardSkeleton } from '@/components/dashboard/dashboard-skeleton';
import { RecentFiles } from '@/components/dashboard/recent-files';
import { QuickAccess } from '@/components/dashboard/quick-access';
import { StorageStatus } from '@/components/dashboard/storage-status';
import { UploadZone } from '@/components/dashboard/upload-zone';

export default function Home() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [isUserLoading, user, router]);

  if (isUserLoading || !user) {
    return <DashboardSkeleton />;
  }

  return (
    <main>
      <DashboardPage>
         <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <div className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4">
              <RecentFiles />
            </div>
            <div className="col-span-1 md:col-span-1 lg:col-span-1 xl:col-span-2">
              <StorageStatus />
            </div>
            <div className="col-span-1 md:col-span-1 lg:col-span-2 xl:col-span-2">
              <QuickAccess />
            </div>
            <div className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4">
              <UploadZone />
            </div>
          </div>
      </DashboardPage>
    </main>
  );
}
