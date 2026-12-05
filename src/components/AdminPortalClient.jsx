'use client';

import { useEffect } from 'react';
import AdminLoadersAndLogin from '@/components/AdminLoadersAndLogin';
import AdminSidebar from '@/components/AdminSidebar';
import AdminHeaderAndBanner from '@/components/AdminHeaderAndBanner';
import AdminViews from '@/components/AdminViews';
import AdminModals from '@/components/AdminModals';
import { initAdminPortal } from '@/lib/adminController';

export default function AdminPortalClient() {
  useEffect(() => {
    initAdminPortal();
  }, []);

  return (
    <>
      <AdminLoadersAndLogin />

      {/* MAIN ADMIN DASHBOARD APPLICATION */}
      <div id="admin-dashboard-app" className="admin-wrapper" style={{ display: 'none' }}>
        <AdminSidebar />
        <main className="main-content">
          <AdminHeaderAndBanner />
          <AdminViews />
        </main>
      </div>

      <AdminModals />
    </>
  );
}
