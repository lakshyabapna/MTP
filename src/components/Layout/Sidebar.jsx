import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, TrainFront, Bell, Banknote, Handshake, ShieldCheck, LogOut, Trophy, BookOpen } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
    const { logout } = useAuth();

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="sidebar-logo">
                    <ShieldCheck size={28} className="text-teal-500" />
                    <span className="text-xl font-bold tracking-tight text-white">UrbanIQ</span>
                </div>
            </div>

            <nav className="sidebar-nav">
                <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/crossings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <TrainFront size={20} />
                    <span>Crossings</span>
                </NavLink>

                <NavLink to="/alerts" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Bell size={20} />
                    <span>Alerts</span>
                </NavLink>

                <NavLink to="/funding" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Banknote size={20} />
                    <span>Funding & SLA</span>
                </NavLink>

                <NavLink to="/vendors" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Trophy size={20} />
                    <span>Vendor Performance</span>
                </NavLink>

                <NavLink to="/partners" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Handshake size={20} />
                    <span>Partners</span>
                </NavLink>

                <NavLink to="/incidents" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <BookOpen size={20} />
                    <span>Post-Mortem</span>
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <NavLink to="/" className="nav-item w-full" style={{ justifyContent: 'flex-start', color: '#EF4444' }} onClick={logout}>
                    <LogOut size={20} />
                    <span>Logout</span>
                </NavLink>
            </div>
        </aside>
    );
};

export default Sidebar;

