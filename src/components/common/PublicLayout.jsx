import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
export default function PublicLayout() { return <div className="min-h-screen bg-[#06070a] text-[#f5f6f8]"><Header /><main><Outlet /></main><Footer /></div>; }
