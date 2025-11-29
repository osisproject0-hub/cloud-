'use client';

import { useUser } from '@/firebase';
import DashboardPage from '@/components/dashboard/dashboard-page';
import LoginPage from './login/page';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [isUserLoading, user, router]);

  if (isUserLoading) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-background">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return null; // or redirect to login
  }

  return (
    <main>
      <DashboardPage />
    </main>
  );
}
