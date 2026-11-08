import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import OnboardingBar from './OnboardingBar';
import { AkiraBuddy } from '../common/AkiraMascot';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0806] text-[#fbf7f0] flex font-sans selection:bg-[#804d2a] selection:text-[#fbf7f0]">
      {/* Merchant Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Dashboard Area (padded for 340px sidebar) */}
      <div className="flex-1 flex flex-col min-w-0 lg:ltr:pl-[340px] lg:rtl:pr-[340px]">
        {/* Topbar */}
        <Topbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Guided Merchant Onboarding Banner */}
        <OnboardingBar />

        {/* Page Content */}
        <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-7xl w-full mx-auto space-y-8">
          <Outlet />
        </main>
      </div>

      {/* Akira Robot Companion */}
      <AkiraBuddy />
    </div>
  );
}
