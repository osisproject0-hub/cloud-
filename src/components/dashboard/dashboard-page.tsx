"use client";

import React from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { DashboardHeader } from "@/components/dashboard/header";
import { RecentFiles } from "@/components/dashboard/recent-files";
import { QuickAccess } from "@/components/dashboard/quick-access";
import { StorageStatus } from "@/components/dashboard/storage-status";
import { UploadZone } from "@/components/dashboard/upload-zone";
import { useUser } from "@/firebase";
import { useRouter } from "next/navigation";

type DashboardPageProps = {
  children?: React.ReactNode;
  title?: string;
}

export default function DashboardPage({ children, title = "Dashboard" }: DashboardPageProps) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  React.useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [isUserLoading, user, router]);

  return (
    <div className="flex min-h-screen w-full bg-background/80">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <DashboardHeader />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <h1 className="mb-6 text-3xl font-bold tracking-tight text-foreground">
              {title}
            </h1>
            {children ? (
              children
            ) : (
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
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
