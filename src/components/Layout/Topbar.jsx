import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Topbar = () => {
    const location = useLocation();
    const { role } = useAuth();

    const getTitle = (pathname) => {
        switch (pathname) {
            case '/dashboard': return 'Operational Dashboard';
            case '/crossings': return 'Level Crossings Management';
            case '/alerts': return 'Safety Alerts & Monitoring';
            case '/funding': return 'Funding & SLA Agreement';
            case '/partners': return 'Partner Impact';
            default: return 'UrbanIQ';
        }
    };

    const getRoleLabel = () => {
        if (role === 'partner') return 'Insurance / Partner';
        if (role === 'admin') return 'System Administrator';
        return 'Regional Officer'; // Default
    };

    return (
        <header className="topbar glass-panel">
            <h1 className="topbar-title">{getTitle(location.pathname)}</h1>

            <div className="topbar-actions">
                <div className="user-profile">
                    <div style={{ textAlign: 'right' }}>
                        <div className="text-sm font-medium">User</div>
                        <div className="text-sm text-muted uppercase" style={{ fontSize: '0.70rem' }}>{getRoleLabel()}</div>
                    </div>
                    <div className="avatar">{role ? role[0].toUpperCase() : 'U'}</div>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
