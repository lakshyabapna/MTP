
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleLogin = (role) => {
        login(role);
        if (role === 'partner') {
            navigate('/partners');
        } else {
            navigate('/dashboard');
        }
    };

    return (
        <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F1F5F9' }}>
            <div className="card" style={{ width: '400px', textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', color: 'var(--accent-teal)' }}>
                    <ShieldCheck size={48} />
                </div>
                <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>UrbanIQ</h1>
                <p className="text-muted" style={{ marginBottom: '2rem' }}>Level Crossing Safety Monitoring</p>

                <div className="flex flex-col gap-2">
                    <button className="card" onClick={() => handleLogin('officer')} style={{ padding: '0.75rem', borderColor: 'var(--accent-blue)', color: 'var(--accent-blue)', fontWeight: 600 }}>
                        Login as Railway Officer
                    </button>
                    <button className="card" onClick={() => handleLogin('partner')} style={{ padding: '0.75rem' }}>
                        Login as Partner / Insurer
                    </button>
                    <button className="card" onClick={() => handleLogin('admin')} style={{ padding: '0.75rem' }}>
                        Login as Admin
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
