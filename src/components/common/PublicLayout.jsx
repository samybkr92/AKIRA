import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
export default function PublicLayout() { return <div className="min-h-screen bg-[#ded9ca] text-[#10140c]"><Header /><main><Outlet /></main><Footer /></div>; }
