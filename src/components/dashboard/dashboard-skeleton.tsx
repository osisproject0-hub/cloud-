'use client';

import { Skeleton } from '@/components/ui/skeleton';

export function DashboardSkeleton() {
  return (
    <div className="flex min-h-screen w-full bg-background/80">
      {/* Sidebar Skeleton */}
      <aside className="hidden w-64 flex-col border-r bg-background/50 p-4 md:flex">
        <div className="flex items-center gap-2 px-2 py-4">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-6 w-32" />
        </div>
        <div className="flex-1 space-y-2 py-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
        <div className="mt-auto flex flex-col gap-4">
          <Skeleton className="h-28 w-full rounded-lg" />
          <Skeleton className="h-10 w-full" />
        </div>
      </aside>
      
      {/* Main Content Skeleton */}
      <div className="flex flex-1 flex-col">
        {/* Header Skeleton */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/60 px-4 backdrop-blur-xl md:px-6">
          <Skeleton className="h-8 w-[300px] rounded-lg" />
          <div className="ml-auto flex items-center gap-4">
            <Skeleton className="h-10 w-24 hidden sm:block" />
            <Skeleton className="h-10 w-10 rounded-full" />
          </div>
        </header>

        {/* Page Content Skeleton */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <Skeleton className="mb-6 h-9 w-48" />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <div className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4">
                <Skeleton className="h-64 rounded-lg" />
              </div>
              <div className="col-span-1 md:col-span-1 lg:col-span-1 xl:col-span-2">
                <Skeleton className="h-40 rounded-lg" />
              </div>
              <div className="col-span-1 md:col-span-1 lg:col-span-2 xl:col-span-2">
                <Skeleton className="h-40 rounded-lg" />
              </div>
              <div className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4">
                <Skeleton className="h-56 rounded-lg" />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
