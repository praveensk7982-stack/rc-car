import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar, { AdminMobileHeader } from './AdminSidebar';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-carbon-950 text-slate-100">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <AdminMobileHeader onMenuOpen={() => setSidebarOpen(true)} />
      <main className="lg:ml-64 min-h-screen p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
