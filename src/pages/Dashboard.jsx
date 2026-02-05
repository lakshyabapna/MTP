import React, { useState } from 'react';
import { TrainFront, AlertTriangle, Activity, FileWarning, MapPin, ChevronRight, Siren, CheckCircle, ArrowRight, ShieldAlert, Clock, HardHat, TrendingUp } from 'lucide-react';
import StatsCard from '../components/Dashboard/StatsCard';
import { KPI_DATA, CROSSINGS_DATA, ALERTS_DATA, ACTIONS_DATA } from '../data/mockData';
import { useNavigate } from 'react-router-dom';
import { clsx } from 'clsx';

const Dashboard = () => {
    const navigate = useNavigate();
    const highRiskCrossings = CROSSINGS_DATA.filter(c => c.riskScore > 50).slice(0, 3);
    const activeAlerts = ALERTS_DATA.slice(0, 3);
    const [actions, setActions] = useState(ACTIONS_DATA);

    const handleAction = (id) => {
        // Simple mock action
        alert(`Action initiated for ${id}. Notification sent to assignee.`);
        setActions(actions.filter(a => a.id !== id));
    };

    return (
        <div className="flex flex-col gap-6 w-full fade-in">
            {/* 🟢 STEP 1: TODAY'S ACTION REQUIRED PANEL */}
            {actions.length > 0 && (
                <div className="card bg-red-50 border-red-100 border-l-4 border-l-red-500 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                        <ShieldAlert size={120} className="text-red-600 animate-pulse" />
                    </div>

                    <div className="flex items-center justify-between mb-4 relative z-10">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-red-100 rounded-lg text-red-600 animate-pulse">
                                <ShieldAlert size={24} />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-slate-800">Action Required Immediately</h2>
                                <p className="text-sm text-red-600 font-medium">Critical safety interventions needed</p>
                            </div>
                        </div>
                        <span className="text-sm font-bold text-red-700 bg-red-100 px-4 py-1.5 rounded-full shadow-sm">
                            {actions.length} Pending
                        </span>
                    </div>

                    <div className="flex flex-col gap-3 relative z-10">
                        {actions.map(action => (
                            <div key={action.id} className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-between border border-red-100 hover:shadow-md transition-all">
                                <div className="flex items-center gap-4">
                                    <div className={clsx(
                                        "w-10 h-10 flex items-center justify-center rounded-full font-bold text-white shadow-sm",
                                        action.priority === 'Critical' ? "bg-red-600" : "bg-orange-500"
                                    )}>
                                        !
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-slate-900">{action.title}</h3>
                                        <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                                            <span className="flex items-center gap-1 font-medium"><AlertTriangle size={14} className="text-amber-500" /> Impact: {action.impact}</span>
                                            <span className="flex items-center gap-1 text-red-600 font-bold bg-red-50 px-2 rounded"><Activity size={14} /> Penalty: {action.penalty}</span>
                                            <span className="flex items-center gap-1"><Clock size={14} /> Deadline: {action.deadline}</span>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => handleAction(action.id)}
                                    className={clsx(
                                        "btn text-white gap-2 shadow-sm hover:shadow-md",
                                        action.type === 'Dispatch' ? "bg-blue-600 hover:bg-blue-500" : "bg-red-600 hover:bg-red-500"
                                    )}>
                                    {action.type === 'Dispatch' ? <HardHat size={16} /> : <TrendingUp size={16} />}
                                    {action.type === 'Dispatch' ? "Dispatch Team" : "Escalate Issue"}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Monitored Crossings"
                    value={KPI_DATA.totalCrossings}
                    icon={TrainFront}
                    color="blue"
                    trend="up"
                    trendValue="+4 New"
                />
                <StatsCard
                    title="Predicted Failures (7d)"
                    value={KPI_DATA.predictedFailures}
                    icon={Activity}
                    color="amber"
                    trend="down"
                    trendValue="AI Forecast"
                />
                <StatsCard
                    title="Active Alerts"
                    value={KPI_DATA.activeAlerts}
                    icon={Siren}
                    color="red"
                />
                <StatsCard
                    title="Financial Risk (Today)"
                    value={KPI_DATA.financialRisk}
                    icon={FileWarning}
                    color="teal"
                    trend="up"
                    trendValue="Potential Penalties"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                {/* High Risk Crossings */}
                <div className="card lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <Activity className="text-red-500" size={20} />
                            Priority Watchlist
                        </h3>
                        <button className="text-sm text-blue-600 font-medium hover:underline" onClick={() => navigate('/crossings')}>View All</button>
                    </div>

                    <div className="flex flex-col gap-3">
                        {highRiskCrossings.map((crossing) => (
                            <div key={crossing.id} className="p-4 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group" onClick={() => navigate(`/crossings/${crossing.id}`)}>
                                <div className="flex justify-between items-center mb-2">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-slate-100 rounded-md text-slate-600 group-hover:bg-white group-hover:shadow-sm transition-all">
                                            <MapPin size={18} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-800">{crossing.location}</h4>
                                            <div className="text-xs text-muted">ID: {crossing.id}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded border border-red-100">
                                            {crossing.systems.gates === 'Malfunction' ? 'Gate Malfunction' : 'System Critical'}
                                        </div>
                                    </div>
                                </div>

                                {/* Risk Bar */}
                                <div className="mt-3">
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="font-medium text-slate-500">Risk Score</span>
                                        <span className="font-bold text-red-600">{crossing.riskScore}/100</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-orange-500 to-red-600 rounded-full"
                                            style={{ width: `${crossing.riskScore}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Live Alerts Feed */}
                <div className="card h-full">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <Siren className="text-blue-500" size={20} />
                            Live Feed
                        </h3>
                        <button className="text-sm text-blue-600 font-medium" onClick={() => navigate('/alerts')}>View All</button>
                    </div>

                    <div className="relative pl-4 border-l-2 border-slate-100 space-y-6">
                        {activeAlerts.map((alert, index) => (
                            <div key={alert.id} className="relative">
                                {/* Timeline Dot */}
                                <div className={clsx(
                                    "absolute -left-[21px] top-1 w-3 h-3 rounded-full border-2 border-white shadow-sm",
                                    alert.severity === 'Critical' ? "bg-red-500" : "bg-amber-500"
                                )}></div>

                                <div className="mb-1 flex justify-between items-start">
                                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{alert.timestamp}</span>
                                    <span className={clsx("text-[10px] px-1.5 py-0.5 rounded font-bold",
                                        alert.severity === 'Critical' ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"
                                    )}>{alert.severity}</span>
                                </div>
                                <h4 className="text-sm font-semibold text-slate-800 mb-1">{alert.type}</h4>
                                <p className="text-xs text-muted mb-2 line-clamp-2">{alert.description}</p>
                                <div className="flex items-center gap-2">
                                    <div className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px] font-bold">
                                        {alert.assignee.charAt(0)}
                                    </div>
                                    <span className="text-xs text-slate-500">Assigned</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
