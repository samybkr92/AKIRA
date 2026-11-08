import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { AkiraBuddy } from './AkiraMascot';

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-[#0a0806] text-[#fbf7f0] selection:bg-[#804d2a] selection:text-[#fbf7f0]">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <AkiraBuddy />
    </div>
  );
}
