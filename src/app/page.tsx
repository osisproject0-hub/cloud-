'use client';

import { useUser } from '@/firebase';
import DashboardPage from '@/components/dashboard/dashboard-page';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardSkeleton } from '@/components/dashboard/dashboard-skeleton';

export default function Home() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [isUserLoading, user, router]);

  if (isUserLoading) {
    return <DashboardSkeleton />;
  }

  if (!user) {
    // We are about to redirect, so returning null is fine.
    // Alternatively, you could show the login page component here.
    return null; 
  }

  return (
    <main>
      <DashboardPage />
    </main>
  );
}
